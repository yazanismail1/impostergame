# Imposter Game 🕵️

A real-time multiplayer **Imposter** party game built with Next.js. Players join
a room with a code, everyone gets the same secret word — except one **imposter**
who doesn't. After a discussion round, players vote on who they think the
imposter is. Fully bilingual: **English** and **العربية** (with RTL support).

## How to play

1. One player taps **Create room** and shares the 4-digit room code.
2. Others tap **Join room** and enter the code (need at least 3 players).
3. The host starts the game. Each player secretly sees the word — the imposter
   only sees that they're the imposter.
4. Players take turns describing the word without saying it.
5. The host opens voting; everyone votes for the suspected imposter.
6. Results reveal the imposter, the word, and who won.

## Tech

- **Next.js 15** (App Router) + React 19, TypeScript.
- **Polling** (every 1.5s) keeps all players in sync — reliable on serverless.
- **Storage**: Upstash Redis (Vercel KV) when configured, with an in-memory
  fallback for local development.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000 in a few browser tabs/devices
```

Locally the in-memory store works out of the box (single process).

## Deploy to Vercel

1. Push this repo to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. **Important:** Vercel runs serverless functions across multiple instances, so
   in-memory state isn't shared between players. Add a free Redis store:
   - Create a database at [console.upstash.com](https://console.upstash.com)
     (or use Vercel's **Storage → KV** integration, which is Upstash).
   - Copy the **REST URL** and **REST token**.
3. In Vercel → **Project Settings → Environment Variables**, add:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. Redeploy. Rooms now work across all devices.

See `.env.example` for the variable names.
