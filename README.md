# NovaTune Web Application

A modern, full-stack web application for streaming and managing music with a beautiful user interface. NovaTune brings the power of YouTube Music to the web with playlist management, music search, and personalized recommendations.

## Features

- **🎵 Music Player** - Stream your favorite songs with a responsive web player
- **📋 Playlist Management** - Create, organize, and manage your music playlists
- **🔍 Music Search** - Discover songs, artists, and albums instantly
- **👤 User Authentication** - Secure login with Manus OAuth
- **🎨 Modern UI** - Beautiful dark theme with responsive design
- **📱 Responsive Design** - Works seamlessly on desktop and mobile devices
- **📊 Listening History** - Track your listening habits and preferences
- **🎯 Personalized Preferences** - Customize theme, language, and notifications

## Tech Stack

### Frontend
- **React 19** - Modern UI library with hooks and concurrent features
- **TypeScript** - Type-safe JavaScript for better development experience
- **Tailwind CSS 4** - Utility-first CSS framework for rapid UI development
- **Wouter** - Lightweight routing library for single-page applications
- **shadcn/ui** - High-quality, accessible React components

### Backend
- **Express 4** - Lightweight and flexible Node.js web framework
- **tRPC 11** - End-to-end type-safe API layer
- **Drizzle ORM** - Type-safe SQL query builder
- **MySQL/TiDB** - Reliable relational database

### Authentication & Infrastructure
- **Manus OAuth** - Secure, passwordless authentication
- **Auto-scaling Infrastructure** - Global CDN for optimal performance
- **Docker** - Containerization for easy deployment

## Getting Started

### Prerequisites
- Node.js 22+ and pnpm
- MySQL 8.0+ or TiDB
- Manus OAuth credentials

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/NovaTune-Web.git
cd NovaTune-Web
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
Create a `.env.local` file with the following variables:
```env
DATABASE_URL=mysql://user:password@localhost:3306/novatune
JWT_SECRET=your-secret-key
VITE_APP_ID=your-manus-app-id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
VITE_APP_TITLE=NovaTune
VITE_APP_LOGO=https://your-logo-url.png
```

4. **Initialize the database**
```bash
pnpm db:push
```

5. **Start the development server**
```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
NovaTune-Web/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── pages/         # Page components (Home, Search, Playlists)
│   │   ├── components/    # Reusable UI components
│   │   ├── lib/           # Utilities and helpers
│   │   └── App.tsx        # Main application component
│   └── index.html         # HTML entry point
├── server/                # Express backend
│   ├── routers.ts         # tRPC procedure definitions
│   ├── db.ts              # Database query helpers
│   └── _core/             # Core framework files
├── drizzle/               # Database schema and migrations
│   └── schema.ts          # Table definitions
├── shared/                # Shared types and constants
└── package.json           # Project dependencies
```

## Available Scripts

```bash
# Development
pnpm dev              # Start dev server with hot reload

# Database
pnpm db:push         # Generate and apply database migrations
pnpm db:studio       # Open Drizzle Studio for database management

# Production
pnpm build           # Build for production
pnpm start           # Start production server

# Quality
pnpm lint            # Run ESLint
pnpm type-check      # Run TypeScript type checking
```

## API Documentation

### Authentication
- `GET /api/oauth/callback` - OAuth callback endpoint
- `POST /api/trpc/auth.logout` - Logout user

### Music Management
- `GET /api/trpc/music.playlists` - Get user's playlists
- `POST /api/trpc/music.createPlaylist` - Create new playlist
- `GET /api/trpc/music.playlistSongs` - Get songs in a playlist
- `POST /api/trpc/music.addToPlaylist` - Add song to playlist
- `POST /api/trpc/music.recordPlay` - Record listening history

### User Preferences
- `GET /api/trpc/preferences.get` - Get user preferences
- `POST /api/trpc/preferences.update` - Update user preferences

## Database Schema

### Users
- `id` - Primary key
- `openId` - Manus OAuth identifier
- `name` - User's display name
- `email` - User's email address
- `role` - User role (user/admin)
- `createdAt` - Account creation timestamp
- `lastSignedIn` - Last login timestamp

### Songs
- `id` - Primary key
- `title` - Song title
- `artist` - Artist name
- `album` - Album name
- `duration` - Song duration in seconds
- `thumbnail` - Album art URL
- `youtubeId` - YouTube video ID

### Playlists
- `id` - Primary key
- `userId` - Owner user ID
- `name` - Playlist name
- `description` - Playlist description
- `isPublic` - Public/private flag

### PlaylistSongs
- `id` - Primary key
- `playlistId` - Playlist reference
- `songId` - Song reference
- `position` - Order in playlist

### ListeningHistory
- `id` - Primary key
- `userId` - User reference
- `songId` - Song reference
- `playedAt` - Play timestamp
- `duration` - Listening duration in seconds

### UserPreferences
- `id` - Primary key
- `userId` - User reference
- `theme` - UI theme (light/dark)
- `language` - Preferred language
- `notificationsEnabled` - Notification flag

## Deployment

### Docker Deployment
```bash
# Build Docker image
docker build -t novatune-web .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=mysql://... \
  -e JWT_SECRET=... \
  novatune-web
```

### Cloud Deployment
The application is optimized for deployment on:
- Vercel (frontend)
- AWS/GCP/Azure (backend)
- Railway, Render, or Heroku (full-stack)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

- [ ] YouTube Music API integration
- [ ] Actual music streaming
- [ ] Social features (sharing, following)
- [ ] Recommendation engine
- [ ] Offline mode
- [ ] Mobile app (React Native)
- [ ] Podcast support
- [ ] Collaborative playlists

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@novatune.com or open an issue on GitHub.

## Acknowledgments

- Built with [React](https://react.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- API powered by [tRPC](https://trpc.io)
- Database with [Drizzle ORM](https://orm.drizzle.team)
- Authentication by [Manus](https://manus.im)

---

**Made with ❤️ by the NovaTune Team**
