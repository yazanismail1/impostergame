import { NextRequest, NextResponse } from "next/server";
import { getRoom, saveRoom } from "@/lib/store";
import {
  Room,
  makePlayerId,
  pickWord,
  randomCode,
  topVoted,
  viewForPlayer,
  withPresence,
} from "@/lib/game";

export const dynamic = "force-dynamic";

const MIN_PLAYERS = 3;

function err(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

// GET /api/game?code=1234&playerId=abc — poll room state (also refreshes presence).
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code")?.trim();
  const playerId = req.nextUrl.searchParams.get("playerId")?.trim();
  if (!code) return err("Missing room code");

  const room = await getRoom(code);
  if (!room) return err("Room not found", 404);

  const now = Date.now();
  let changed = false;
  if (playerId) {
    const player = room.players.find((p) => p.id === playerId);
    if (player) {
      player.lastSeen = now;
      changed = true;
    }
  }
  if (changed) await saveRoom(room);

  const view = viewForPlayer(withPresence(room, now), playerId ?? "");
  return NextResponse.json(view);
}

// POST /api/game — action dispatch.
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return err("Invalid request body");
  }

  const action = String(body.action ?? "");
  const now = Date.now();

  // --- create ---------------------------------------------------------------
  if (action === "create") {
    const name = String(body.name ?? "").trim().slice(0, 20);
    if (!name) return err("Name required");

    // Generate a unique code (retry a few times on the rare collision).
    let code = randomCode();
    for (let i = 0; i < 5 && (await getRoom(code)); i++) code = randomCode();

    const playerId = makePlayerId();
    const room: Room = {
      code,
      phase: "lobby",
      players: [
        { id: playerId, name, isHost: true, connected: true, lastSeen: now },
      ],
      hostId: playerId,
      word: null,
      category: null,
      imposterId: null,
      votes: {},
      round: 0,
      createdAt: now,
    };
    await saveRoom(room);
    return NextResponse.json({ code, playerId });
  }

  // All other actions require a code.
  const code = String(body.code ?? "").trim();
  if (!code) return err("Missing room code");
  const room = await getRoom(code);
  if (!room) return err("Room not found", 404);

  // --- join -----------------------------------------------------------------
  if (action === "join") {
    const name = String(body.name ?? "").trim().slice(0, 20);
    if (!name) return err("Name required");

    // Allow re-joining with an existing playerId (e.g. page refresh).
    const existingId = body.playerId ? String(body.playerId) : null;
    if (existingId) {
      const existing = room.players.find((p) => p.id === existingId);
      if (existing) {
        existing.name = name;
        existing.lastSeen = now;
        await saveRoom(room);
        return NextResponse.json({ code, playerId: existing.id });
      }
    }

    if (room.phase !== "lobby") return err("Game already started", 409);
    if (room.players.length >= 12) return err("Room is full", 409);

    const playerId = makePlayerId();
    room.players.push({
      id: playerId,
      name,
      isHost: false,
      connected: true,
      lastSeen: now,
    });
    await saveRoom(room);
    return NextResponse.json({ code, playerId });
  }

  const playerId = String(body.playerId ?? "").trim();
  if (!playerId) return err("Missing player id");
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return err("You are not in this room", 403);
  player.lastSeen = now;

  // --- start ----------------------------------------------------------------
  if (action === "start") {
    if (room.hostId !== playerId) return err("Only the host can start", 403);
    const active = room.players.filter((p) => now - p.lastSeen < 30_000);
    if (active.length < MIN_PLAYERS) return err("Need at least 3 players", 400);

    const { category, word } = pickWord();
    const imposter =
      room.players[Math.floor(Math.random() * room.players.length)];

    room.phase = "playing";
    room.word = { en: word.en, ar: word.ar };
    room.category = { en: category.en, ar: category.ar };
    room.imposterId = imposter.id;
    room.votes = {};
    room.round += 1;
    await saveRoom(room);
    return NextResponse.json({ ok: true });
  }

  // --- go to voting ---------------------------------------------------------
  if (action === "startVote") {
    if (room.hostId !== playerId) return err("Only the host can do that", 403);
    if (room.phase !== "playing") return err("Not in play phase", 409);
    room.phase = "voting";
    await saveRoom(room);
    return NextResponse.json({ ok: true });
  }

  // --- vote -----------------------------------------------------------------
  if (action === "vote") {
    if (room.phase !== "voting") return err("Not in voting phase", 409);
    const votedId = String(body.votedId ?? "").trim();
    const valid =
      votedId === "skip" || room.players.some((p) => p.id === votedId);
    if (!valid) return err("Invalid vote");
    room.votes[playerId] = votedId;

    // Auto-reveal once every connected player has voted.
    const connected = room.players.filter((p) => now - p.lastSeen < 30_000);
    const allVoted = connected.every((p) => room.votes[p.id] !== undefined);
    if (allVoted) room.phase = "results";

    await saveRoom(room);
    return NextResponse.json({ ok: true });
  }

  // --- reveal (host forces results) -----------------------------------------
  if (action === "reveal") {
    if (room.hostId !== playerId) return err("Only the host can reveal", 403);
    room.phase = "results";
    await saveRoom(room);
    return NextResponse.json({ ok: true, top: topVoted(room) });
  }

  // --- restart (back to lobby for a new round) ------------------------------
  if (action === "restart") {
    if (room.hostId !== playerId) return err("Only the host can restart", 403);
    room.phase = "lobby";
    room.word = null;
    room.category = null;
    room.imposterId = null;
    room.votes = {};
    await saveRoom(room);
    return NextResponse.json({ ok: true });
  }

  // --- leave ----------------------------------------------------------------
  if (action === "leave") {
    room.players = room.players.filter((p) => p.id !== playerId);
    delete room.votes[playerId];
    // Reassign host if the host left.
    if (room.hostId === playerId && room.players.length > 0) {
      room.players[0].isHost = true;
      room.hostId = room.players[0].id;
    }
    await saveRoom(room);
    return NextResponse.json({ ok: true });
  }

  await saveRoom(room);
  return err("Unknown action");
}
