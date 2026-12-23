# Gravity Dance Academy — demo site

Single-page demo for Gravity Dance Academy, Rajajinagar. React + TypeScript + Vite + Tailwind v4, animations with `motion`. No backend: the enrolment form opens WhatsApp with a prefilled message.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. Vercel detects Vite (build `npm run build`, output `dist`).
3. Or from the terminal: `npx vercel` (preview) then `npx vercel --prod`.

## Photos

- All images live in `public/images/gravity/`. Only use photos the academy itself posted.
- After adding/replacing a photo, run `npm run images` to make the 640px / 1280px web versions.
- Gallery photos are in `PHOTOS` in `src/data.ts`. All six show in the same 4:3 frame; `pos` moves the crop.

## Still to fill in

Nothing unfinished shows on the page. These stay hidden until filled in `src/data.ts`:

- `BATCHES`: age ranges and exact times (until then visitors get an "Ask for timings on WhatsApp" link)
- `SHEKAR_BIO` and `TEAM`: Shekar Master's bio, and the other teachers with portraits
- `VIDEOS`: performance videos, shown above the photos

## Before going live (with the owner’s approval)

- Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- Change `public/robots.txt` to allow indexing.
- Replace every image with originals supplied by the owner.
- Remove the "Demo preview prepared by Bipin" footer line if the owner prefers.
