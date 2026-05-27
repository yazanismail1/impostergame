"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/LangProvider";
import {
  ApiError,
  createRoom,
  getStoredName,
  joinRoom,
  storeName,
  storePlayerId,
} from "@/lib/client";

export default function Home() {
  const { t, toggle, lang } = useLang();
  const router = useRouter();
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<"create" | "join" | null>(null);

  useEffect(() => {
    setName(getStoredName());
  }, []);

  function fail(e: unknown) {
    if (e instanceof ApiError) setError(e.message);
    else setError(t.errorGeneric);
    setBusy(null);
  }

  async function handleCreate() {
    setError("");
    if (!name.trim()) return setError(t.enterNameFirst);
    setBusy("create");
    try {
      storeName(name.trim());
      const { code: newCode, playerId } = await createRoom(name.trim());
      storePlayerId(newCode, playerId);
      router.push(`/room/${newCode}`);
    } catch (e) {
      fail(e);
    }
  }

  async function handleJoin() {
    setError("");
    if (!name.trim()) return setError(t.enterNameFirst);
    if (!code.trim()) return setError(t.enterCode);
    setBusy("join");
    try {
      storeName(name.trim());
      const { code: joined, playerId } = await joinRoom(
        code.trim(),
        name.trim()
      );
      storePlayerId(joined, playerId);
      router.push(`/room/${joined}`);
    } catch (e) {
      fail(e);
    }
  }

  return (
    <main className="page">
      <div className="topbar">
        <div className="brand">
          <span className="logo">🕵️</span>
          {t.appTitle}
        </div>
        <button className="lang-toggle" onClick={toggle}>
          {lang === "en" ? "العربية" : "English"}
        </button>
      </div>

      <div className="hero">
        <h1>{t.appTitle}</h1>
        <p>{t.tagline}</p>
      </div>

      <div className="card">
        <label>{t.yourName}</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.namePlaceholder}
          maxLength={20}
        />

        <button
          className="btn"
          onClick={handleCreate}
          disabled={busy !== null}
        >
          {busy === "create" ? <span className="spin" /> : t.createRoom}
        </button>

        <div className="divider">{t.or}</div>

        <label>{t.roomCode}</label>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          placeholder={t.codePlaceholder}
          inputMode="numeric"
          maxLength={4}
        />
        <button
          className="btn secondary"
          onClick={handleJoin}
          disabled={busy !== null}
        >
          {busy === "join" ? <span className="spin" /> : t.joinRoom}
        </button>

        {error && <div className="error">{error}</div>}
      </div>
    </main>
  );
}
