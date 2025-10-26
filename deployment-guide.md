# Deployment Guide

## Option 1: Vercel (Recommended - Free)

Vercel offers free hosting for both frontend and backend with their serverless functions.

### Steps:
1. **Prepare for deployment**:
   ```bash
   # Create a vercel.json in the root
   ```

2. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

**Result**: Your app will be live at `https://your-app-name.vercel.app`

---

## Option 2: Netlify + Railway

### Frontend on Netlify (Free):
1. Build the frontend: `cd frontend && npm run build`
2. Drag the `build` folder to netlify.com
3. Your frontend is live!

### Backend on Railway (Free):
1. Connect your GitHub repo to Railway
2. Deploy the backend folder
3. Update frontend API URLs

---

## Option 3: Heroku (Free Tier)

### Backend:
```bash
cd backend
git init
heroku create your-app-backend
git add .
git commit -m "Deploy backend"
git push heroku main
```

### Frontend:
```bash
cd frontend
# Update API URLs to point to Heroku backend
npm run build
# Deploy build folder to Netlify or Surge
```

---

## Option 4: GitHub Pages + Free Backend

### Frontend on GitHub Pages:
1. Build: `npm run build`
2. Push to `gh-pages` branch
3. Enable GitHub Pages in repo settings

### Backend Options:
- Railway (free)
- Render (free)
- Cyclic (free)

---

## Quick Deploy Commands

### For Vercel (Full-stack):
```bash
npm i -g vercel
vercel --prod
```

### For Netlify (Frontend only):
```bash
cd frontend
npm run build
npx netlify-cli deploy --prod --dir=build
```

### Environment Variables
Remember to set these in your deployment platform:
- `NODE_ENV=production`
- `PORT=3001` (for backend)
- Frontend API URL pointing to deployed backend