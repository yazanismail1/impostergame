# Deploying the Clinical Psych Trainer

This app is a **fully static site** (all logic runs in the browser; progress is
saved in each device's `localStorage`). That means you can deploy it as a plain
folder of files — no server, no build step on the host.

You have **two zips**:

| Zip | What's inside | Use it to… |
|-----|---------------|-----------|
| `clinical-psych-trainer-static-site.zip` | The already-built site (HTML/CSS/JS) | **Deploy right now**, no build needed |
| `clinical-psych-trainer-source.zip` | The Next.js source code | Edit cards / rebuild / deploy via Git |

---

## ⚡ Easiest: drag-and-drop the static zip (Netlify Drop)

The fastest "just deploy the zip" path, no account setup or CLI:

1. Go to **<https://app.netlify.com/drop>**
2. **Drag `clinical-psych-trainer-static-site.zip` onto the page** (or unzip it
   and drag the folder).
3. It deploys instantly and gives you a live URL like
   `https://something-random.netlify.app`. Done.

(You can create a free Netlify account afterward to rename the site / keep it.)

Cloudflare Pages (<https://pages.cloudflare.com>) has the same
"upload the folder" option if you prefer.

---

## ▲ Deploy the static zip to Vercel (CLI — no GitHub)

Vercel's website doesn't have a drag-a-zip button, but its CLI deploys a folder
directly. Unzip the static site first, then:

```bash
cd clinical-psych-trainer-static-site      # the unzipped folder (has index.html)
npx vercel deploy --prod
```

- It will ask you to log in (email or GitHub OAuth — **no repository is
  created**).
- When it asks about settings, accept the defaults. Because these are prebuilt
  static files, there's nothing to build.
- You get a `https://….vercel.app` URL.

---

## 🛠️ Deploy the source (Vercel + GitHub — the "official" way)

Use `clinical-psych-trainer-source.zip` if you want Vercel to rebuild on every
change:

1. Unzip it, create an empty repo at <https://github.com/new>, then:
   ```bash
   cd clinical-psych-trainer
   git init && git add . && git commit -m "init"
   git branch -M main
   git remote add origin https://github.com/<you>/clinical-psych-trainer.git
   git push -u origin main
   ```
2. Import the repo at <https://vercel.com/new> → **Deploy** (Next.js is
   auto-detected).

---

## 🔁 Rebuilding after editing cards

If you edit files in `lib/cards/` (from the source zip):

```bash
npm install
npm run build     # regenerates the static site into ./out
```

Then redeploy `./out` (drag to Netlify, or `npx vercel deploy --prod` inside it).

---

## Note on saved progress

Progress is stored per-browser in `localStorage` — it stays on whichever
device/browser it was created on. To move it, use **Progress → Export backup**
on one device and **Import backup** on another. Redeploying the site never
touches saved progress.
