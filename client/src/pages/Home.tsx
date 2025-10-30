import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Music, Play, Plus, Search as SearchIcon } from "lucide-react";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState<string | null>(null);
  const [, navigate] = useLocation();
  
  // Fetch user's playlists
  const { data: playlists, isLoading: playlistsLoading } = trpc.music.playlists.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );
  
  // Get user preferences
  const { data: preferences } = trpc.preferences.get.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-black flex flex-col items-center justify-center">
        <div className="text-center space-y-6">
          <Music className="w-16 h-16 text-purple-400 mx-auto" />
          <h1 className="text-4xl font-bold text-white">{APP_TITLE}</h1>
          <p className="text-gray-300 text-lg">Your music, your way. Stream, discover, and enjoy.</p>
          <Button
            size="lg"
            onClick={() => window.location.href = getLoginUrl()}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Sign in to Continue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Header */}
      <header className="bg-black/50 backdrop-blur border-b border-gray-800 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Music className="w-8 h-8 text-purple-400" />
            <h1 className="text-2xl font-bold">{APP_TITLE}</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/search")}>
              <SearchIcon className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/playlists")}>
              <Music className="w-4 h-4 mr-2" />
              Playlists
            </Button>
            <span className="text-gray-300">Welcome, {user?.name}</span>
            <Button variant="outline" size="sm" onClick={() => logout()}>
              Sign out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Music Player */}
        <Card className="bg-gradient-to-r from-purple-900/50 to-black/50 border-purple-800 p-8">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Now Playing</h2>
              <p className="text-gray-400">{currentSong || "Select a song to play"}</p>
            </div>
            <Button
              size="lg"
              className="bg-purple-600 hover:bg-purple-700"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              <Play className="w-5 h-5 mr-2" />
              {isPlaying ? "Pause" : "Play"}
            </Button>
          </div>
        </Card>

        {/* Playlists Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your Playlists</h2>
            <Button className="bg-purple-600 hover:bg-purple-700" size="sm" onClick={() => navigate("/playlists")}>
              <Plus className="w-4 h-4 mr-2" />
              New Playlist
            </Button>
          </div>

          {playlistsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-gray-800/50 border-gray-700 h-40 animate-pulse" />
              ))}
            </div>
          ) : playlists && playlists.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {playlists.map((playlist) => (
                <Card
                  key={playlist.id}
                  className="bg-gray-800/50 border-gray-700 p-4 hover:bg-gray-700/50 cursor-pointer transition"
                  onClick={() => navigate("/playlists")}
                >
                  <h3 className="font-semibold text-lg">{playlist.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{playlist.description}</p>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
              <p className="text-gray-400">No playlists yet. Create one to get started!</p>
            </Card>
          )}
        </div>

        {/* Ad Banner */}
        <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-800 p-4 text-center">
          <p className="text-gray-300">Advertisement Space</p>
        </Card>
      </main>
    </div>
  );
}
