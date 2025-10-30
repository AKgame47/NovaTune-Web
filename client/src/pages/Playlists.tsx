import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Music, Plus, Trash2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useState } from "react";

export default function Playlists() {
  const { isAuthenticated } = useAuth();
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<number | null>(null);
  const [showNewPlaylistForm, setShowNewPlaylistForm] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");

  // Fetch user's playlists
  const { data: playlists, isLoading: playlistsLoading } = trpc.music.playlists.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Fetch songs in selected playlist
  const { data: playlistSongs, isLoading: songsLoading } = trpc.music.playlistSongs.useQuery(
    { playlistId: selectedPlaylistId || 0 },
    { enabled: selectedPlaylistId !== null && isAuthenticated }
  );

  // Create playlist mutation
  const createPlaylistMutation = trpc.music.createPlaylist.useMutation({
    onSuccess: () => {
      setNewPlaylistName("");
      setShowNewPlaylistForm(false);
      // Invalidate playlists query to refetch
    },
  });

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;
    await createPlaylistMutation.mutateAsync({
      name: newPlaylistName,
      description: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Playlists Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Playlists</h2>
              <Button
                size="sm"
                className="bg-purple-600 hover:bg-purple-700"
                onClick={() => setShowNewPlaylistForm(!showNewPlaylistForm)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* New Playlist Form */}
            {showNewPlaylistForm && (
              <Card className="bg-gray-800/50 border-gray-700 p-4 space-y-2">
                <input
                  type="text"
                  placeholder="Playlist name..."
                  value={newPlaylistName}
                  onChange={(e) => setNewPlaylistName(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={handleCreatePlaylist}
                    disabled={createPlaylistMutation.isPending}
                  >
                    Create
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowNewPlaylistForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            )}

            {/* Playlists List */}
            <div className="space-y-2">
              {playlistsLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="bg-gray-800/50 border-gray-700 h-12 animate-pulse" />
                  ))}
                </div>
              ) : playlists && playlists.length > 0 ? (
                playlists.map((playlist) => (
                  <Card
                    key={playlist.id}
                    className={`bg-gray-800/50 border-gray-700 p-3 cursor-pointer transition ${
                      selectedPlaylistId === playlist.id
                        ? "bg-purple-900/50 border-purple-600"
                        : "hover:bg-gray-700/50"
                    }`}
                    onClick={() => setSelectedPlaylistId(playlist.id)}
                  >
                    <h3 className="font-semibold truncate">{playlist.name}</h3>
                    <p className="text-gray-400 text-xs truncate">{playlist.description}</p>
                  </Card>
                ))
              ) : (
                <Card className="bg-gray-800/50 border-gray-700 p-4 text-center">
                  <p className="text-gray-400 text-sm">No playlists yet</p>
                </Card>
              )}
            </div>
          </div>

          {/* Playlist Details */}
          <div className="lg:col-span-2">
            {selectedPlaylistId !== null ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Playlist Songs</h2>

                {songsLoading ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <Card key={i} className="bg-gray-800/50 border-gray-700 h-16 animate-pulse" />
                    ))}
                  </div>
                ) : playlistSongs && playlistSongs.length > 0 ? (
                  <div className="space-y-2">
                    {playlistSongs.map((item: any, index: number) => (
                      <Card
                        key={index}
                        className="bg-gray-800/50 border-gray-700 p-4 hover:bg-gray-700/50 cursor-pointer transition flex items-center justify-between"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <Music className="w-10 h-10 text-purple-400 flex-shrink-0" />
                          <div className="flex-1">
                            <h3 className="font-semibold">{item.songs?.title || "Unknown"}</h3>
                            <p className="text-gray-400 text-sm">{item.songs?.artist}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
                    <p className="text-gray-400">No songs in this playlist</p>
                  </Card>
                )}
              </div>
            ) : (
              <Card className="bg-gray-800/50 border-gray-700 p-8 text-center h-full flex items-center justify-center">
                <p className="text-gray-400">Select a playlist to view songs</p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
