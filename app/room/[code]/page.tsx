"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLang } from "@/components/LangProvider";
import {
  ApiError,
  GameView,
  castVote,
  fetchState,
  getStoredName,
  getStoredPlayerId,
  joinRoom,
  leaveRoom,
  reveal,
  restart,
  startGame,
  startVote,
  storeName,
  storePlayerId,
} from "@/lib/client";

const POLL_MS = 1500;
const COLORS = [
  "#7c5cff",
  "#ff5c8a",
  "#34d399",
  "#fbbf24",
  "#38bdf8",
  "#f472b6",
  "#a3e635",
  "#fb923c",
  "#c084fc",
  "#2dd4bf",
  "#f87171",
  "#60a5fa",
];

function colorFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return COLORS[h % COLORS.length];
}

export default function RoomPage() {
  const { code } = useParams<{ code: string }>();
  const router = useRouter();
  const { t, lang, toggle } = useLang();

  const [playerId, setPlayerId] = useState<string | null>(null);
  const [state, setState] = useState<GameView | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [needName, setNeedName] = useState(false);
  const [joinName, setJoinName] = useState("");
  const [busy, setBusy] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // --- establish identity (rejoin if needed) --------------------------------
  useEffect(() => {
    let cancelled = false;
    async function init() {
      const stored = getStoredPlayerId(code);
      if (stored) {
        setPlayerId(stored);
        return;
      }
      const savedName = getStoredName();
      if (!savedName) {
        setNeedName(true);
        return;
      }
      try {
        const { playerId: pid } = await joinRoom(code, savedName);
        if (cancelled) return;
        storePlayerId(code, pid);
        setPlayerId(pid);
      } catch (e) {
        if (e instanceof ApiError && e.status === 404) setError(t.roomNotFound);
        else setNeedName(true);
      }
    }
    init();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  // --- polling --------------------------------------------------------------
  const poll = useCallback(async () => {
    if (!playerId) return;
    try {
      const s = await fetchState(code, playerId);
      setState(s);
      setError("");
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) {
        setError(t.roomNotFound);
        if (pollRef.current) clearInterval(pollRef.current);
      } else if (e instanceof ApiError && e.status === 403) {
        // We were removed / unknown player — clear identity and ask to rejoin.
        setNeedName(true);
        setPlayerId(null);
        if (pollRef.current) clearInterval(pollRef.current);
      }
    }
  }, [code, playerId, t.roomNotFound]);

  useEffect(() => {
    if (!playerId) return;
    poll();
    pollRef.current = setInterval(poll, POLL_MS);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [playerId, poll]);

  async function handleJoinWithName() {
    if (!joinName.trim()) return setError(t.enterNameFirst);
    setBusy(true);
    setError("");
    try {
      storeName(joinName.trim());
      const { playerId: pid } = await joinRoom(code, joinName.trim());
      storePlayerId(code, pid);
      setPlayerId(pid);
      setNeedName(false);
    } catch (e) {
      if (e instanceof ApiError) setError(e.message);
      else setError(t.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  async function action(fn: () => Promise<unknown>) {
    setBusy(true);
    setError("");
    try {
      await fn();
      await poll();
    } catch (e) {
      if (e instanceof ApiError) setError(e.message);
      else setError(t.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  async function handleLeave() {
    if (playerId) {
      try {
        await leaveRoom(code, playerId);
      } catch {
        /* ignore */
      }
    }
    router.push("/");
  }

  function copyCode() {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  // --- render helpers -------------------------------------------------------
  const Topbar = (
    <div className="topbar">
      <div className="brand">
        <span className="logo">🕵️</span>
        {t.appTitle}
      </div>
      <button className="lang-toggle" onClick={toggle}>
        {lang === "en" ? "العربية" : "English"}
      </button>
    </div>
  );

  if (needName) {
    return (
      <main className="page">
        {Topbar}
        <div className="hero">
          <h1>
            {t.roomCode}: {code}
          </h1>
        </div>
        <div className="card">
          <label>{t.yourName}</label>
          <input
            value={joinName}
            onChange={(e) => setJoinName(e.target.value)}
            placeholder={t.namePlaceholder}
            maxLength={20}
          />
          <button className="btn" onClick={handleJoinWithName} disabled={busy}>
            {busy ? <span className="spin" /> : t.joinRoom}
          </button>
          {error && <div className="error">{error}</div>}
          <button className="btn secondary" onClick={() => router.push("/")}>
            {t.backHome}
          </button>
        </div>
      </main>
    );
  }

  if (error && !state) {
    return (
      <main className="page">
        {Topbar}
        <div className="card">
          <div className="error">{error}</div>
          <button className="btn secondary" onClick={() => router.push("/")}>
            {t.backHome}
          </button>
        </div>
      </main>
    );
  }

  if (!state) {
    return (
      <main className="page">
        {Topbar}
        <div className="center-status">
          <span className="spin" /> {t.connecting}
        </div>
      </main>
    );
  }

  const isHost = state.hostId === state.you.id;
  const word = state.word ? (lang === "ar" ? state.word.ar : state.word.en) : "";
  const category = state.category
    ? lang === "ar"
      ? state.category.ar
      : state.category.en
    : "";

  function PlayerRow({
    id,
    name,
    isHostP,
  }: {
    id: string;
    name: string;
    isHostP: boolean;
    connected: boolean;
  }) {
    return (
      <div className="player-row">
        <div className="avatar" style={{ background: colorFor(id) }}>
          {name.slice(0, 1).toUpperCase()}
        </div>
        <span className="player-name">{name}</span>
        {id === state!.you.id && <span className="tag you">{t.you}</span>}
        {isHostP && <span className="tag">{t.host}</span>}
      </div>
    );
  }

  return (
    <main className="page">
      {Topbar}

      {(state.phase === "lobby" || state.phase === "results") && (
        <div className="code-banner">
          <div>
            <small>{t.roomCode}</small>
            <span className="code">{code}</span>
          </div>
          <button className="copy-btn" onClick={copyCode}>
            {copied ? t.copied : t.copy}
          </button>
        </div>
      )}

      {/* ---------------- LOBBY ---------------- */}
      {state.phase === "lobby" && (
        <div className="card">
          <div className="section-title">
            <h2>{t.players}</h2>
            <span className="badge">{state.players.length}</span>
          </div>
          <div className="players">
            {state.players.map((p) => (
              <PlayerRow
                key={p.id}
                id={p.id}
                name={p.name}
                isHostP={p.isHost}
                connected={p.connected}
              />
            ))}
          </div>

          {isHost ? (
            <>
              <button
                className="btn"
                disabled={busy || state.players.length < 3}
                onClick={() => action(() => startGame(code, state.you.id))}
              >
                {busy ? <span className="spin" /> : t.startGame}
              </button>
              {state.players.length < 3 && (
                <p className="muted" style={{ textAlign: "center" }}>
                  {t.needPlayers}
                </p>
              )}
            </>
          ) : (
            <p className="center-status">{t.waiting}</p>
          )}

          {error && <div className="error">{error}</div>}
          <button className="btn danger" onClick={handleLeave}>
            {t.leave}
          </button>
        </div>
      )}

      {/* ---------------- PLAYING ---------------- */}
      {state.phase === "playing" && (
        <div>
          <div style={{ textAlign: "center" }}>
            <span className="category-pill">
              {t.category}: {category}
            </span>
          </div>
          {state.you.isImposter ? (
            <div className="word-card imposter">
              <div className="label">{t.yourWord}</div>
              <div className="word">{t.youAreImposter}</div>
              <div className="hint">{t.imposterHint}</div>
            </div>
          ) : (
            <div className="word-card crew">
              <div className="label">{t.yourWord}</div>
              <div className="word">{word}</div>
              <div className="hint">{t.crewHint}</div>
            </div>
          )}

          <div className="card">
            <div className="section-title">
              <h2>{t.players}</h2>
              <span className="badge">{state.players.length}</span>
            </div>
            <div className="players">
              {state.players.map((p) => (
                <PlayerRow
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  isHostP={p.isHost}
                  connected={p.connected}
                />
              ))}
            </div>

            {isHost ? (
              <button
                className="btn"
                disabled={busy}
                onClick={() => action(() => startVote(code, state.you.id))}
              >
                {t.goToVote}
              </button>
            ) : (
              <p className="center-status">{t.crewHint}</p>
            )}
            {error && <div className="error">{error}</div>}
          </div>
        </div>
      )}

      {/* ---------------- VOTING ---------------- */}
      {state.phase === "voting" && (
        <div className="card">
          <div className="section-title">
            <h2>{t.votePrompt}</h2>
            <span className="badge">
              {state.voteCount}/{state.players.length} {t.votesIn}
            </span>
          </div>
          <div>
            {state.players.map((p) => (
              <button
                key={p.id}
                className={`vote-btn ${
                  state.youVoted === p.id ? "selected" : ""
                }`}
                disabled={busy}
                onClick={() => action(() => castVote(code, state.you.id, p.id))}
              >
                <span
                  className="avatar"
                  style={{ background: colorFor(p.id), width: 30, height: 30 }}
                >
                  {p.name.slice(0, 1).toUpperCase()}
                </span>
                {p.name}
                {p.id === state.you.id && (
                  <span className="tag you" style={{ marginInlineStart: "auto" }}>
                    {t.you}
                  </span>
                )}
              </button>
            ))}
            <button
              className={`vote-btn ${state.youVoted === "skip" ? "selected" : ""}`}
              disabled={busy}
              onClick={() => action(() => castVote(code, state.you.id, "skip"))}
            >
              ⏭️ {t.skipVote}
            </button>
          </div>

          {isHost && (
            <button
              className="btn"
              disabled={busy}
              onClick={() => action(() => reveal(code, state.you.id))}
            >
              {t.revealResults}
            </button>
          )}
          {!isHost && <p className="center-status">{t.waitingVotes}</p>}
          {error && <div className="error">{error}</div>}
        </div>
      )}

      {/* ---------------- RESULTS ---------------- */}
      {state.phase === "results" && (
        <ResultsView
          state={state}
          lang={lang}
          t={t}
          isHost={isHost}
          busy={busy}
          onRestart={() => action(() => restart(code, state.you.id))}
          onLeave={handleLeave}
          error={error}
        />
      )}

      <div className="spacer" />
    </main>
  );
}

function ResultsView({
  state,
  lang,
  t,
  isHost,
  busy,
  onRestart,
  onLeave,
  error,
}: {
  state: GameView;
  lang: string;
  t: ReturnType<typeof useLang>["t"];
  isHost: boolean;
  busy: boolean;
  onRestart: () => void;
  onLeave: () => void;
  error: string;
}) {
  const imposter = state.players.find((p) => p.id === state.imposterId);
  const word = state.word ? (lang === "ar" ? state.word.ar : state.word.en) : "";
  const tally = state.tally ?? [];
  const maxCount = Math.max(1, ...tally.map((x) => x.count));

  // Crew wins if the imposter is among the top-voted (and there were votes).
  const topCount = tally.length ? tally[0].count : 0;
  const topIds = tally.filter((x) => x.count === topCount && topCount > 0);
  const caught =
    topIds.length > 0 && topIds.some((x) => x.playerId === state.imposterId);

  return (
    <>
      <div className={`result-banner ${caught ? "crew" : "imposter"}`}>
        {caught ? t.crewWins : t.imposterWins}
      </div>

      <div className="card">
        <div className="reveal-row">
          <span className="k">{t.theImposterWas}</span>
          <span className="v" style={{ color: "var(--danger)" }}>
            {imposter?.name ?? "?"}
          </span>
        </div>
        <div className="reveal-row">
          <span className="k">{t.theWordWas}</span>
          <span className="v" style={{ color: "var(--success)" }}>
            {word}
          </span>
        </div>

        <div style={{ marginTop: 18 }}>
          <div className="section-title">
            <h2>{t.mostVoted}</h2>
          </div>
          {tally.map((row) => (
            <div className="tally-bar" key={row.playerId}>
              <span className="name">{row.name}</span>
              <div className="bar">
                <div
                  className="fill"
                  style={{ width: `${(row.count / maxCount) * 100}%` }}
                />
              </div>
              <span className="cnt">{row.count}</span>
            </div>
          ))}
        </div>

        {isHost ? (
          <button className="btn" disabled={busy} onClick={onRestart}>
            {busy ? <span className="spin" /> : t.playAgain}
          </button>
        ) : (
          <p className="center-status">{t.waiting}</p>
        )}
        {error && <div className="error">{error}</div>}
        <button className="btn danger" onClick={onLeave}>
          {t.leave}
        </button>
      </div>
    </>
  );
}
