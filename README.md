# Birthday Information App

A mobile-first web application that provides users with interesting information about their birthday, including historical events, famous people born on that date, and horoscope insights.

## Features

- **Historical Events**: Discover notable events that occurred on your birthday
- **Famous Birthdays**: See which famous people share your birthday
- **Horoscope**: Get your daily horoscope based on your zodiac sign
- **Mobile-First Design**: Optimized for mobile devices with PWA support
- **Responsive**: Works beautifully on all screen sizes

## Technology Stack

- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first CSS framework
- **PWA Support** - Installable as a mobile app

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Accessing from Your Phone

To access the app from your phone on the same network:

1. **Find your computer's local IP address:**
   - **macOS/Linux**: Run `ifconfig | grep "inet " | grep -v 127.0.0.1` or `ipconfig getifaddr en0` (macOS)
   - **Windows**: Run `ipconfig` and look for "IPv4 Address" under your active network adapter
   - Or use the helper script: `npm run get-ip`

2. **Make sure your phone is on the same Wi-Fi network** as your computer

3. **Access the app from your phone's browser** using:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```
   For example: `http://192.168.1.100:3000`

4. **If it still doesn't work:**
   - Check your firewall settings (allow port 3000)
   - Make sure both devices are on the same network
   - Try restarting the dev server

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── page.tsx                 # Main landing page
├── layout.tsx               # Root layout
├── results/
│   └── page.tsx            # Results page
├── api/
│   └── birthday/
│       └── route.ts        # API route for fetching data
└── components/
    ├── DateInput.tsx       # Date selection component
    ├── HistoricalEvents.tsx
    ├── FamousBirthdays.tsx
    ├── Horoscope.tsx
    └── LoadingSpinner.tsx
```

## API Integrations

- **Historical Events & Birthdays**: [On This Day API](https://today.zenquotes.io/) (free, no API key required)
- **Horoscope**: [Aztro API](https://aztro.sameerkumar.website/) (free, no authentication required)

## Usage

1. Enter your birth month and day on the home page
2. Click "Discover Your Birthday"
3. View historical events, famous birthdays, and your horoscope

## PWA Icons

To enable full PWA functionality, add icon files:
- `public/icon-192.png` (192x192 pixels)
- `public/icon-512.png` (512x512 pixels)

The app will work without these icons, but they're recommended for a complete PWA experience.

## License

MIT
