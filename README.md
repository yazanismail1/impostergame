# 🧠 Clinical Psychology Interview Trainer

An adaptive flashcard web app built to prepare for a **Master's in Clinical
Psychology admissions interview** (Ibn Haldun University, Istanbul) — covering
the **HR / motivational**, **technical**, and **academic** parts of the
interview.

It's designed for someone returning to the field after a break: a large card
library to train hard, questions you miss come back automatically, and the app
quietly pushes harder on your weak spots.

---

## ✨ What it does

- **138+ flashcards** across 13 topics: psychopathology & DSM-5-TR, assessment,
  therapy, clinical skills, research methods, statistics, ethics, developmental,
  personality, biological bases, social psychology, plus dedicated **HR /
  motivation** and **academic discussion** interview cards with model answers
  and coaching tips.
- **Wrong answers come back.** Anything you grade "Again" or "Hard" is
  re-queued within the session *and* rescheduled to reappear soon — you can't
  finish a session having dodged the cards you didn't know.
- **Adaptive, weak-spot targeting.** Card selection is weighted by (a) how weak
  your accuracy is in each topic and (b) how often you've personally missed each
  card. The more you struggle with something, the more it shows up.
- **Spaced repetition.** A Leitner-style box system schedules cards at growing
  intervals (1 → 2 → 4 → 8 → 16 days) as you get them right, so knowledge stays
  fresh through interview day.
- **Self-grading + multiple choice.** Open cards flip to reveal a model answer
  and the key points a strong answer should hit; some cards are auto-graded
  multiple choice.
- **Progress that persists.** All progress is saved to your browser's
  `localStorage` — no account, no server. A **Progress** page shows mastery per
  topic, a 14-day activity chart, and a day-streak. You can **export/import** a
  backup file to move between devices.
- **Keyboard shortcuts.** `Space` to reveal, `1`–`4` to grade.

---

## 🚀 Deploy to Vercel (recommended)

Because this session couldn't create a GitHub repo for you automatically, here
is the full manual path. It takes about 5 minutes.

### 1. Create an empty GitHub repo
Go to <https://github.com/new>, name it (e.g. `clinical-psych-trainer`), leave it
**empty** (no README/gitignore), and create it.

### 2. Push this project to it
From inside this project folder:

```bash
git init
git add .
git commit -m "Initial commit: Clinical Psychology interview trainer"
git branch -M main
git remote add origin https://github.com/<your-username>/clinical-psych-trainer.git
git push -u origin main
```

### 3. Import into Vercel
1. Go to <https://vercel.com/new> and sign in with GitHub.
2. Select the repo you just pushed.
3. Vercel auto-detects **Next.js** — no configuration needed. Just click
   **Deploy**.
4. In ~1 minute you'll get a live URL (e.g.
   `https://clinical-psych-trainer.vercel.app`). Open it on any device.

> **Note on progress + devices:** progress is stored per-browser in
> `localStorage`. It follows the browser/device, not an account. To carry
> progress to another device, use **Progress → Export backup** and **Import
> backup** on the other device.

### Alternative: deploy without GitHub (Vercel CLI)

```bash
npm i -g vercel
vercel        # follow the prompts; accept the Next.js defaults
vercel --prod # promote to production
```

---

## 🖥️ Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Build a production bundle:

```bash
npm run build
npm run start
```

Requires Node.js 18.18+ (Node 20+ recommended).

---

## 🗂️ Project structure

```
app/
  layout.tsx          Root layout + metadata
  page.tsx            Dashboard: stats, topics, session launcher
  study/page.tsx      Study session runner (queue, re-queue, results)
  progress/page.tsx   Progress, charts, data export/import/reset
  globals.css         All styling (dark, calm study theme)
components/
  Header.tsx          Top navigation
  Flashcard.tsx       The flip card: reveal, multiple choice, self-grading
lib/
  types.ts            Card, progress, category models
  cards/              The flashcard library, one file per topic
    index.ts          Combines all topics into ALL_CARDS
  engine.ts           Adaptive selection + spaced-repetition + stats
  storage.ts          localStorage load/save/export/import
  useStudy.ts         React hook wiring state ↔ persistence
```

---

## 🧩 How the adaptive engine works (short version)

Each card has a `CardProgress` record: a Leitner `box`, a `dueAt` timestamp,
correct/wrong counts, a streak, and a `lapses` count for repeatedly-forgotten
"leech" cards.

- **Grading:** `Again` → box 0, re-shown soon; `Hard` → stays low, re-shown
  soon; `Good` → +1 box; `Easy` → +2 boxes. Box determines the next interval.
- **Selection** (`buildQueue`): every candidate card gets a weight combining its
  **category weakness** (inverse of your accuracy there), your **personal
  accuracy** on that specific card, a **leech boost**, and an **overdue boost**.
  Cards are then sampled without replacement, so weak-spot cards appear far more
  often while ordering still varies session to session.
- **Modes:** *Adaptive* (default), *Due for review* (spaced-repetition only),
  and *Review mistakes* (only previously-missed cards).

---

## ✏️ Adding or editing cards

Open the relevant file in `lib/cards/` (e.g. `interviewHr.ts`) and add an entry
to the exported array:

```ts
{
  id: "hr-012",                    // must be unique
  category: "interview-hr",
  topic: "Motivation",
  difficulty: 2,                    // 1 foundational · 2 core · 3 advanced
  question: "…",
  answer: "…",
  keyPoints: ["…", "…"],           // optional, shown as chips
  // For an auto-graded multiple-choice card, also add:
  // choices: ["A", "B", "C", "D"],
  // correctIndex: 1,
}
```

New cards enter rotation automatically. Duplicate IDs are flagged in the
dev console.

---

## 🔒 Privacy

No analytics, no backend, no accounts. Everything you do stays in your own
browser. The only persistence is `localStorage` on your device.

Good luck with the interview. 💙
