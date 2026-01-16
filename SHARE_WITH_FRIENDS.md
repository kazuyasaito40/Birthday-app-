# Share Your App with Friends! 🎉

Now that your code is on GitHub, you need to deploy it to get a shareable link.

## Deploy to Vercel (Takes 2 minutes!)

### Step 1: Go to Vercel
1. Open your browser
2. Go to: **https://vercel.com**

### Step 2: Sign In
1. Click **"Sign Up"** (or **"Log In"** if you have an account)
2. **Sign in with GitHub** (click the GitHub button)
3. Authorize Vercel to access your GitHub

### Step 3: Deploy Your Project
1. After signing in, you'll see the Vercel dashboard
2. Click the big button: **"Add New Project"** (or **"Import Project"**)
3. You'll see a list of your GitHub repositories
4. Find and click on: **"Bday-app"** (or **"kazuyasaito40/Bday-app"**)
5. Click **"Import"**

### Step 4: Configure (Usually Auto-Detected)
- Vercel will automatically detect it's a Next.js app
- **Framework Preset**: Should show "Next.js"
- **Root Directory**: Leave as `./` (default)
- **Build Command**: Leave as default
- **Output Directory**: Leave as default
- Click **"Deploy"** button

### Step 5: Wait for Deployment
- Wait 1-2 minutes while Vercel builds and deploys your app
- You'll see a progress bar
- When it says "Ready", you're done! ✅

### Step 6: Get Your Shareable Link! 🎉
- After deployment, you'll see your project page
- At the top, you'll see a URL like: **`https://bday-app.vercel.app`**
- **This is your shareable link!**

---

## Share with Friends! 📱

Send them this link:
```
https://your-app-name.vercel.app
```

They can:
- Open it on their phone
- Open it on their computer
- Use it from anywhere in the world!

---

## Future Updates

**Good news!** Once connected to GitHub:
- Every time you push code to GitHub, Vercel will **automatically redeploy**
- Your friends will always see the latest version
- No need to manually redeploy!

---

## Troubleshooting

**Can't find your repository?**
- Make sure you signed in with the same GitHub account
- Check that the repo is public (or you've given Vercel access)

**Deployment failed?**
- Check the deployment logs in Vercel
- Make sure `package.json` has a "build" script (it does!)

**Need help?**
- Vercel has great documentation: https://vercel.com/docs

---

## Alternative: Deploy via Command Line

If you prefer command line:

```bash
# Install Vercel CLI (one time)
npm install -g vercel

# Or use npx (no install needed)
npx vercel

# Follow the prompts
# It will ask you to login, then deploy
```

But the web interface is easier! 😊
