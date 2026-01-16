# Push Your Code to GitHub

Your code is committed and ready! Now you need to push it. Here are your options:

## Option 1: Use GitHub CLI (Easiest)

If you have GitHub CLI installed:

```bash
gh auth login
git push origin main
```

## Option 2: Use Personal Access Token

1. **Create a Personal Access Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Give it a name like "Bday App"
   - Select scope: **repo** (check the box)
   - Click "Generate token"
   - **Copy the token** (you'll only see it once!)

2. **Push using the token:**
   ```bash
   git push https://YOUR_TOKEN@github.com/kazuyasaito40/Bday-app.git main
   ```
   (Replace YOUR_TOKEN with the token you copied)

## Option 3: Use SSH (If you have SSH keys set up)

If you have SSH keys configured with GitHub:

```bash
git remote set-url origin git@github.com:kazuyasaito40/Bday-app.git
git push origin main
```

## Option 4: Use GitHub Desktop App

1. Download GitHub Desktop: https://desktop.github.com
2. Open the app and sign in
3. It will detect your repository
4. Click "Push origin" button

---

## After Pushing

Once your code is on GitHub, you can deploy to Vercel:

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Select your repository: `kazuyasaito40/Bday-app`
5. Click "Deploy"
6. Get your shareable link! 🎉
