# Run the bot 24/7 (from GitHub)

## 1. Fix the error locally (done)

Dependencies are in `package.json`. If you get "Cannot find module 'dotenv'", run:

```bash
npm install
npm start
```

---

## 2. Deploy from GitHub for 24/7

Push this project to a **GitHub repo** (don’t commit `.env` — it’s in `.gitignore`). Then use one of these:

### Option A: Render (free tier)

1. Go to [render.com](https://render.com) and sign in with **GitHub**.
2. **New** → **Background Worker**.
3. Connect your **GitHub repo** and select this project.
4. Set:
   - **Build command:** `npm install`
   - **Start command:** `npm start`
5. In **Environment**, add:
   - `DISCORD_TOKEN` = your bot token  
   - `CLIENT_ID` = `1473574421318078464`
6. Click **Create Background Worker**. Render will build and run the bot 24/7 (free tier has a monthly hour limit that usually fits one worker).

### Option B: Railway

1. Go to [railway.app](https://railway.app) and sign in with **GitHub**.
2. **New Project** → **Deploy from GitHub repo** → choose this repo.
3. In the service → **Variables**, add:
   - `DISCORD_TOKEN` = your bot token  
   - `CLIENT_ID` = `1473574421318078464`
4. Railway uses `npm start` by default. Deploy and the bot runs 24/7 (paid after trial).

### Option C: Fly.io

1. Install [flyctl](https://fly.io/docs/hands-on/install-flyctl/).
2. In the project folder run: `fly launch` (choose no to PostgreSQL, pick region).
3. Set secrets:
   ```bash
   fly secrets set DISCORD_TOKEN=your_token CLIENT_ID=1473574421318078464
   ```
4. Add a `Dockerfile` (see below) then run `fly deploy`.

**Minimal Dockerfile for Fly.io:**

```dockerfile
FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
CMD ["npm", "start"]
```

---

**Important:** Never commit `.env` or your token to GitHub. Use each platform’s **Environment variables** (or **Secrets**) and set `DISCORD_TOKEN` and `CLIENT_ID` there.
