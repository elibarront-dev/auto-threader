# Push this project to GitHub

## Step 1: Install Git (if you haven’t)

1. Download **Git for Windows**: https://git-scm.com/download/win  
2. Run the installer (defaults are fine).  
3. **Close and reopen** PowerShell or Cursor so `git` is in your PATH.

---

## Step 2: Create a new repo on GitHub

1. Go to **https://github.com/new**  
2. **Repository name:** e.g. `discord-thumbnail-bot`  
3. Choose **Public**  
4. **Do not** check “Add a README” (you already have files).  
5. Click **Create repository**.

---

## Step 3: Run these commands in your project folder

Open PowerShell in `Discord bot` (or use the terminal in Cursor) and run:

```powershell
cd "C:\Users\mzesh\Desktop\Mixer\Discord bot"

git init
git add .
git commit -m "Initial commit: Discord thumbnail bot"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

**Replace** `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and the repo name you chose (e.g. `https://github.com/mzesh/discord-thumbnail-bot.git`).

If GitHub asks for login, use a **Personal Access Token** as the password (Settings → Developer settings → Personal access tokens).

---

Done. After this, you can connect the repo to Render (or another host) for 24/7 hosting — see **DEPLOY.md**.
