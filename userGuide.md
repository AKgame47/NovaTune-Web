# NovaTune Web Application - User Guide

**Website:** https://novatune-web.manus.space (after deployment)

**Purpose:** Stream, discover, and manage your music collection with a modern web-based music player that integrates with YouTube Music.

**Access:** Login required via Manus OAuth authentication.

---

## Powered by Manus

NovaTune-Web is built with a cutting-edge tech stack designed for performance and scalability:

**Frontend:** React 19 + TypeScript + Tailwind CSS 4 - Modern, responsive UI with real-time updates  
**Backend:** Express 4 + tRPC 11 - Type-safe API layer with end-to-end type safety  
**Database:** MySQL/TiDB - Reliable data persistence with automatic scaling  
**Authentication:** Manus OAuth - Secure, passwordless authentication  
**Deployment:** Auto-scaling infrastructure with global CDN for lightning-fast performance worldwide

---

## Using Your Website

### Getting Started

After signing in with your Manus account, you'll see the **Home** page with three main features:

1. **Music Player** - "Now Playing" section at the top where you can play and pause music
2. **Your Playlists** - Browse and manage your personal music playlists
3. **Advertisement Space** - Curated content recommendations

### Navigating the App

Use the top navigation bar to access all features:

- **Search** - Click the search icon to find songs, artists, or albums
- **Playlists** - Click the music note icon to view and manage your playlists
- **Sign out** - Click "Sign out" to end your session

### Creating a Playlist

1. Click the **"New Playlist"** button on the Home page
2. Enter a playlist name in the dialog
3. Click **"Create"** to save your new playlist
4. Start adding songs to your playlist from the Search page

### Searching for Music

1. Click **"Search"** in the top navigation
2. Type a song title, artist name, or album name
3. Click **"Search"** or press Enter
4. Browse results and click **"Play"** to start listening

### Managing Playlists

1. Click **"Playlists"** in the top navigation
2. Select a playlist from the left sidebar
3. View all songs in that playlist
4. Remove songs by clicking the trash icon next to each song

---

## Managing Your Website

### Settings & Preferences

Access your user preferences through the app:

1. Go to **Settings** (coming soon) to customize your experience
2. Choose your preferred theme (light/dark)
3. Select your language
4. Enable or disable notifications

### Dashboard

Monitor your listening activity and statistics:

- View your most-played songs
- Track your listening history
- See playlist statistics

### Database Management

Your music data is securely stored in our database:

- Playlists and songs are automatically backed up
- Your listening history is preserved for personalized recommendations
- User preferences are synced across all devices

---

## Next Steps

Talk to Manus AI anytime to request changes or add features to your music player. 

**Ready to explore?** Start by creating your first playlist and adding your favorite songs. Use the Search feature to discover new music and build your perfect collection.

---

## Production Readiness

Before going live with a production deployment, ensure you have:

- Valid YouTube Music API credentials (update in Settings → Secrets)
- Production OAuth configuration from Manus
- Database backups configured
- HTTPS enabled for all connections

Get production credentials from the respective service websites before deploying to production.
