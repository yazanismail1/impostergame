// Browser-side helpers for talking to the game API and tracking identity.

export interface PlayerView {
  id: string;
  name: string;
  isHost: boolean;
  connected: boolean;
}

export interface GameView {
  code: string;
  phase: "lobby" | "playing" | "voting" | "results";
  round: number;
  hostId: string;
  players: PlayerView[];
  you: { id: string; isImposter: boolean };
  category: { en: string; ar: string } | null;
  word?: { en: string; ar: string } | null;
  voteCount: number;
  youVoted: string | null;
  imposterId?: string | null;
  tally?: { playerId: string; name: string; count: number }[];
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function post<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch("/api/game", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data.error ?? "Request failed", res.status);
  }
  return data as T;
}

export function createRoom(name: string) {
  return post<{ code: string; playerId: string }>({ action: "create", name });
}

export function joinRoom(code: string, name: string, playerId?: string | null) {
  return post<{ code: string; playerId: string }>({
    action: "join",
    code,
    name,
    playerId: playerId ?? undefined,
  });
}

export function startGame(code: string, playerId: string) {
  return post({ action: "start", code, playerId });
}

export function startVote(code: string, playerId: string) {
  return post({ action: "startVote", code, playerId });
}

export function castVote(code: string, playerId: string, votedId: string) {
  return post({ action: "vote", code, playerId, votedId });
}

export function reveal(code: string, playerId: string) {
  return post({ action: "reveal", code, playerId });
}

export function restart(code: string, playerId: string) {
  return post({ action: "restart", code, playerId });
}

export function leaveRoom(code: string, playerId: string) {
  return post({ action: "leave", code, playerId });
}

export async function fetchState(
  code: string,
  playerId: string
): Promise<GameView> {
  const res = await fetch(
    `/api/game?code=${encodeURIComponent(code)}&playerId=${encodeURIComponent(
      playerId
    )}`,
    { cache: "no-store" }
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? "Failed", res.status);
  return data as GameView;
}

// --- local identity ---------------------------------------------------------
const idKey = (code: string) => `imposter_pid_${code}`;

export function getStoredPlayerId(code: string): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(idKey(code));
}

export function storePlayerId(code: string, playerId: string) {
  localStorage.setItem(idKey(code), playerId);
}

export function getStoredName(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem("imposter_name") ?? "";
}

export function storeName(name: string) {
  localStorage.setItem("imposter_name", name);
}
