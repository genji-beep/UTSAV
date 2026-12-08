# Birthday App (React + Node, Vercel-ready)

- `src/`           React (Vite) frontend
- `api/`           Node serverless functions (Vercel)
- `public/assets/` all images from Files.zip -> /assets/<file>
- `public/songs/`  put songs here -> /songs/<file>, listed at /api/songs

## Run
    npm install
    npm run dev        # frontend only
    npx vercel dev     # frontend + /api together

## Deploy
Push to GitHub and import into Vercel (framework auto-detects as Vite), or run `npx vercel`.
