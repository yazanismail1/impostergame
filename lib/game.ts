// Core game types and logic for the Imposter game.

export type Phase = "lobby" | "playing" | "voting" | "results";

export interface Player {
  id: string;
  name: string;
  isHost: boolean;
  connected: boolean;
  lastSeen: number;
}

export interface Room {
  code: string;
  phase: Phase;
  players: Player[];
  hostId: string;
  // Secret word for this round (bilingual). Empty in lobby.
  word: { en: string; ar: string } | null;
  category: { en: string; ar: string } | null;
  imposterId: string | null;
  // voterId -> votedPlayerId ("skip" allowed)
  votes: Record<string, string>;
  round: number;
  createdAt: number;
}

export interface WordEntry {
  en: string;
  ar: string;
}

export interface Category {
  en: string;
  ar: string;
  words: WordEntry[];
}

// Bilingual word bank.
export const CATEGORIES: Category[] = [
  {
    en: "Animals",
    ar: "حيوانات",
    words: [
      { en: "Lion", ar: "أسد" },
      { en: "Elephant", ar: "فيل" },
      { en: "Dolphin", ar: "دلفين" },
      { en: "Penguin", ar: "بطريق" },
      { en: "Camel", ar: "جمل" },
      { en: "Eagle", ar: "نسر" },
      { en: "Rabbit", ar: "أرنب" },
      { en: "Snake", ar: "ثعبان" },
    ],
  },
  {
    en: "Food",
    ar: "طعام",
    words: [
      { en: "Pizza", ar: "بيتزا" },
      { en: "Falafel", ar: "فلافل" },
      { en: "Sushi", ar: "سوشي" },
      { en: "Hummus", ar: "حمص" },
      { en: "Burger", ar: "برغر" },
      { en: "Mango", ar: "مانجو" },
      { en: "Chocolate", ar: "شوكولاتة" },
      { en: "Rice", ar: "أرز" },
    ],
  },
  {
    en: "Places",
    ar: "أماكن",
    words: [
      { en: "Beach", ar: "شاطئ" },
      { en: "Airport", ar: "مطار" },
      { en: "Hospital", ar: "مستشفى" },
      { en: "School", ar: "مدرسة" },
      { en: "Desert", ar: "صحراء" },
      { en: "Mountain", ar: "جبل" },
      { en: "Market", ar: "سوق" },
      { en: "Library", ar: "مكتبة" },
    ],
  },
  {
    en: "Sports",
    ar: "رياضة",
    words: [
      { en: "Football", ar: "كرة القدم" },
      { en: "Basketball", ar: "كرة السلة" },
      { en: "Swimming", ar: "سباحة" },
      { en: "Tennis", ar: "تنس" },
      { en: "Boxing", ar: "ملاكمة" },
      { en: "Running", ar: "جري" },
      { en: "Cycling", ar: "ركوب الدراجات" },
      { en: "Chess", ar: "شطرنج" },
    ],
  },
  {
    en: "Jobs",
    ar: "وظائف",
    words: [
      { en: "Doctor", ar: "طبيب" },
      { en: "Teacher", ar: "معلم" },
      { en: "Pilot", ar: "طيار" },
      { en: "Chef", ar: "طاهٍ" },
      { en: "Engineer", ar: "مهندس" },
      { en: "Police", ar: "شرطي" },
      { en: "Farmer", ar: "مزارع" },
      { en: "Artist", ar: "فنان" },
    ],
  },
];

export function randomCode(): string {
  // 4-digit room code, avoids leading-zero ambiguity by starting at 1000.
  return String(Math.floor(1000 + Math.random() * 9000));
}

export function makePlayerId(): string {
  return (
    Math.random().toString(36).slice(2, 10) +
    Math.random().toString(36).slice(2, 6)
  );
}

export function pickWord(): { category: Category; word: WordEntry } {
  const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const word = category.words[Math.floor(Math.random() * category.words.length)];
  return { category, word };
}

const PRESENCE_TIMEOUT = 20_000; // mark disconnected after 20s without polling

export function withPresence(room: Room, now: number): Room {
  return {
    ...room,
    players: room.players.map((p) => ({
      ...p,
      connected: now - p.lastSeen < PRESENCE_TIMEOUT,
    })),
  };
}

export interface VoteTally {
  playerId: string;
  name: string;
  count: number;
}

export function tallyVotes(room: Room): VoteTally[] {
  const counts: Record<string, number> = {};
  for (const voted of Object.values(room.votes)) {
    if (voted === "skip") continue;
    counts[voted] = (counts[voted] ?? 0) + 1;
  }
  return room.players
    .map((p) => ({ playerId: p.id, name: p.name, count: counts[p.id] ?? 0 }))
    .sort((a, b) => b.count - a.count);
}

// Returns the player(s) with the most votes. Length > 1 means a tie.
export function topVoted(room: Room): VoteTally[] {
  const tally = tallyVotes(room);
  if (tally.length === 0) return [];
  const max = tally[0].count;
  if (max === 0) return [];
  return tally.filter((t) => t.count === max);
}

// What a specific player is allowed to see — the imposter never learns the word.
export function viewForPlayer(room: Room, playerId: string) {
  const isImposter = room.imposterId === playerId;
  const base = {
    code: room.code,
    phase: room.phase,
    round: room.round,
    hostId: room.hostId,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      isHost: p.isHost,
      connected: p.connected,
    })),
    you: { id: playerId, isImposter },
    category: room.category,
    voteCount: Object.keys(room.votes).length,
    youVoted: room.votes[playerId] ?? null,
  };

  if (room.phase === "playing" || room.phase === "voting") {
    return {
      ...base,
      word: isImposter ? null : room.word,
    };
  }

  if (room.phase === "results") {
    return {
      ...base,
      word: room.word,
      imposterId: room.imposterId,
      tally: tallyVotes(room),
    };
  }

  return base;
}
