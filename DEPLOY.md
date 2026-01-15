# Deploy Your App - Share with Friends! 🚀

## Option 1: Vercel (Recommended - Easiest & Free)

Vercel is made by the creators of Next.js and is the easiest way to deploy.

### Quick Deploy (5 minutes):

1. **Install Vercel CLI** (if you don't have it):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy your app**:
   ```bash
   vercel
   ```
   - Follow the prompts (press Enter for defaults)
   - It will ask if you want to link to an existing project - say No
   - It will ask for project name - press Enter for default
   - It will ask for directory - press Enter (it's `.`)

4. **Get your link!**
   - After deployment, Vercel will give you a URL like: `https://your-app-name.vercel.app`
   - This is your shareable link! 🎉

5. **For production deployment** (optional):
   ```bash
   vercel --prod
   ```

### Alternative: Deploy via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign up/login with GitHub
4. Click "Add New Project"
5. Import your repository
6. Click "Deploy" (Vercel auto-detects Next.js settings)
7. Get your link!

---

## Option 2: Netlify (Also Free & Easy)

1. **Install Netlify CLI**:
   ```bash
   npm i -g netlify-cli
   ```

2. **Login**:
   ```bash
   netlify login
   ```

3. **Build your app**:
   ```bash
   npm run build
   ```

4. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

---

## Option 3: Railway (Free Tier Available)

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Next.js and deploys!

---

## After Deployment

Once deployed, you'll get a URL like:
- `https://your-app-name.vercel.app` (Vercel)
- `https://your-app-name.netlify.app` (Netlify)
- `https://your-app-name.up.railway.app` (Railway)

**Share this link with your friends!** 📱

---

## Troubleshooting

If the build fails:
1. Make sure all dependencies are in `package.json`
2. Run `npm run build` locally first to check for errors
3. Check the deployment logs in your hosting platform
