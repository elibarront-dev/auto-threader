# Discord Thumbnail Bot

Bot that creates a thread per thumbnail with **left image**, **right image**, **mid image**, and **tagline** so your teammate can review thumbnails in one place.

## Command

- **`/thumbnail`** — Title, left image, right image, mid image, tagline → creates a thread and posts everything in order with labels.

## Run locally

```bash
npm install
npm start
```

Copy `.env.example` to `.env` and set `DISCORD_TOKEN` and `CLIENT_ID`.

## 24/7 hosting

See [DEPLOY.md](DEPLOY.md) for pushing to GitHub and deploying on Render, Railway, or Fly.io.
