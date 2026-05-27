import type { Room } from "./game";

// Storage abstraction. Uses Upstash Redis (REST) when configured, otherwise
// falls back to an in-memory map. The in-memory map only works within a single
// process, so it is fine for local dev but unreliable across Vercel's
// serverless instances — set UPSTASH_REDIS_REST_URL / _TOKEN for production.

const URL = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const useRedis = Boolean(URL && TOKEN);

const ROOM_TTL_SECONDS = 60 * 60 * 6; // rooms expire after 6h of inactivity

// --- in-memory fallback -----------------------------------------------------
// Survives module reloads in dev via globalThis.
const globalStore = globalThis as unknown as {
  __imposterRooms?: Map<string, { room: Room; expires: number }>;
};
const memory =
  globalStore.__imposterRooms ??
  (globalStore.__imposterRooms = new Map());

// --- redis helpers ----------------------------------------------------------
async function redis(command: (string | number)[]): Promise<{ result: unknown }> {
  const res = await fetch(URL!, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Redis error ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

function key(code: string) {
  return `imposter:room:${code}`;
}

export async function getRoom(code: string): Promise<Room | null> {
  if (useRedis) {
    const { result } = await redis(["GET", key(code)]);
    if (!result) return null;
    return JSON.parse(result as string) as Room;
  }
  const entry = memory.get(code);
  if (!entry) return null;
  if (entry.expires < Date.now()) {
    memory.delete(code);
    return null;
  }
  return entry.room;
}

export async function saveRoom(room: Room): Promise<void> {
  if (useRedis) {
    await redis([
      "SET",
      key(room.code),
      JSON.stringify(room),
      "EX",
      ROOM_TTL_SECONDS,
    ]);
    return;
  }
  memory.set(room.code, {
    room,
    expires: Date.now() + ROOM_TTL_SECONDS * 1000,
  });
}

export async function roomExists(code: string): Promise<boolean> {
  return (await getRoom(code)) !== null;
}
