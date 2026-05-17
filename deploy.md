# 🚀 Deployment Guide — Vemula Sailahith Portfolio

This guide covers how to deploy your portfolio for free using **Vercel** (recommended) or **Netlify**.

---

## Option 1: Deploy to Vercel (Recommended)

Vercel is the fastest option — zero config, automatic HTTPS, and a free custom subdomain.

### Step 1: Push your project to GitHub

If you haven't already, push your project to GitHub:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/vemulasailahith/<your-repo-name>.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New Project"**.
3. Import your portfolio repository from GitHub.
4. Vercel will auto-detect it as a **Vite** project.
5. Keep all default settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **"Deploy"**.

Your site will be live at:
```
https://<your-repo-name>.vercel.app
```

### Step 3: Automatic Deployments

Every time you `git push` to `main`, Vercel will automatically redeploy your site. ✅

---

## Option 2: Deploy to Netlify

### Step 1: Build the project locally

```bash
npm run build
```

This creates a `dist/` folder with the production build.

### Step 2: Deploy on Netlify

**Option A — Drag & Drop (Quickest):**
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop your `dist/` folder onto the page.
3. Your site is live instantly!

**Option B — Connect GitHub (Recommended for auto-deploy):**
1. Go to [https://app.netlify.com](https://app.netlify.com) and sign in.
2. Click **"Add new site" → "Import an existing project"**.
3. Connect your GitHub repo.
4. Set:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
5. Click **"Deploy site"**.

---

## Option 3: GitHub Pages

### Step 1: Install gh-pages

```bash
npm install --save-dev gh-pages
```

### Step 2: Update `package.json`

Add this to your `package.json` scripts:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Also add a `homepage` field:

```json
"homepage": "https://vemulasailahith.github.io/<repo-name>"
```

### Step 3: Update `vite.config.js`

```js
export default defineConfig({
  base: '/<repo-name>/',
  // ...other config
})
```

### Step 4: Deploy

```bash
npm run deploy
```

Your site will be live at:
```
https://vemulasailahith.github.io/<repo-name>/
```

---

## Pre-Deployment Checklist

- [ ] Resume PDF is in `/public/resume.pdf`
- [ ] All profile links (GitHub, LinkedIn) are correct
- [ ] Contact info (email, phone, location) is updated
- [ ] Run `npm run build` locally to check for errors
- [ ] Test the production build with `npm run preview`

---

## Test Production Build Locally

Before deploying, always test the production build:

```bash
npm run build
npm run preview
```

This runs your built site at `http://localhost:4173`.

---

## Comparison Table

| Feature | Vercel | Netlify | GitHub Pages |
|---|---|---|---|
| Auto deploy from GitHub | Yes | Yes | Yes |
| Free custom domain | Yes | Yes | Yes |
| HTTPS | Yes | Yes | Yes |
| Zero config for Vite | Yes | Yes | No |
