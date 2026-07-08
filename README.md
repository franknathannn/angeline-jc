# For You — a dedicated playlist site

Next.js 16 + TypeScript + Tailwind CSS. Three songs, each with its own page that has three slides: **Lyrics**, **Photos**, and **Letter**.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Everything you'll want to edit lives in one file

`lib/songs.ts` — this is the only file you need to touch to make it yours:

- **Photos**: drop your images into `public/photos/` and update each `src` path (e.g. `/photos/wonderwall-1.jpg`). You can add as many photos per song as you like — the carousel dots update automatically.
- **Letter**: replace the `paragraphs` array with your own words. Each string in the array becomes its own paragraph.
- **Lyrics**: these are left as placeholder verse/chorus labels rather than the real lyrics — song lyrics are copyrighted, so they couldn't be pre-filled for Wonderwall, Last Night on Earth, or When I Met You. Just replace the placeholder `lines` arrays with the actual lyrics, one line per string, and it'll lay out the same way.
- **Song details**: `title`, `artist`, and `duration` are just plain text fields at the top of each song entry.

## Deploying

The easiest option is [Vercel](https://vercel.com) (built by the same team as Next.js — push to GitHub, import the repo, done). Netlify and Cloudflare Pages also work fine.

## Structure

```
app/
  page.tsx              — landing page (three ticket cards)
  song/[slug]/page.tsx   — individual song page
components/
  SongSlides.tsx         — tab switcher between Lyrics / Photos / Letter
  LyricsPanel.tsx
  PhotoStrip.tsx
  LetterCard.tsx
  Ribbon.tsx             — the little red ribbon bookmark graphic
lib/
  songs.ts               — all your content goes here
public/photos/           — your images go here
```
