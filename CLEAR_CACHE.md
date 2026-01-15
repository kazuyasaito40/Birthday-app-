# How to Clear Cache on Your Phone

If changes aren't showing up on your phone, follow these steps:

## Step 1: Restart the Dev Server

1. Stop the current dev server (Ctrl+C or Cmd+C in terminal)
2. Delete the `.next` folder: `rm -rf .next` (or delete it manually)
3. Restart the server: `npm run dev`

## Step 2: Clear Browser Cache on Your Phone

### iPhone (Safari):
1. Go to Settings → Safari
2. Scroll down and tap "Clear History and Website Data"
3. Confirm by tapping "Clear History and Data"
4. Go back to your app and refresh

### Android (Chrome):
1. Open Chrome
2. Tap the three dots menu (⋮)
3. Go to Settings → Privacy and security
4. Tap "Clear browsing data"
5. Select "Cached images and files"
6. Tap "Clear data"
7. Go back to your app and refresh

### Alternative: Hard Refresh
- **iPhone Safari**: Hold the refresh button, then tap "Reload Without Content Blockers"
- **Android Chrome**: Tap the menu (⋮) → "Reload" (or swipe down to refresh)

## Step 3: Use Private/Incognito Mode

Try accessing the app in private/incognito mode to bypass cache:
- **iPhone Safari**: Tap the tabs icon → "Private" → Enter URL
- **Android Chrome**: Tap menu → "New incognito tab" → Enter URL

## Step 4: Verify the Server is Running

Make sure you can see the changes on your computer first:
1. Open `http://localhost:3000` on your computer
2. Verify the changes are visible there
3. Then try on your phone

## Step 5: Check the IP Address

Make sure you're using the correct IP address:
1. Run `npm run get-ip` to get your current IP
2. Use that exact IP address on your phone
