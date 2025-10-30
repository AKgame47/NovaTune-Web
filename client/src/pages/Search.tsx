import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search as SearchIcon, Music } from "lucide-react";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    // TODO: Implement actual YouTube Music API search
    // For now, showing placeholder results
    setTimeout(() => {
      setSearchResults([
        {
          id: "1",
          title: "Example Song 1",
          artist: "Artist Name",
          album: "Album Name",
          duration: 240,
        },
        {
          id: "2",
          title: "Example Song 2",
          artist: "Another Artist",
          album: "Another Album",
          duration: 180,
        },
      ]);
      setIsSearching(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Search Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Search Music</h1>
          <p className="text-gray-400">Find your favorite songs, artists, and albums</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search songs, artists, albums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 text-white placeholder-gray-500"
              />
            </div>
            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700"
              disabled={isSearching}
            >
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </form>

        {/* Search Results */}
        {searchResults.length > 0 ? (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Results for "{searchQuery}"</h2>
            <div className="space-y-2">
              {searchResults.map((song) => (
                <Card
                  key={song.id}
                  className="bg-gray-800/50 border-gray-700 p-4 hover:bg-gray-700/50 cursor-pointer transition flex items-center justify-between"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <Music className="w-10 h-10 text-purple-400 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{song.title}</h3>
                      <p className="text-gray-400 text-sm">{song.artist} • {song.album}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm">{Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, "0")}</span>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      Play
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : searchQuery ? (
          <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
            <p className="text-gray-400">No results found for "{searchQuery}"</p>
          </Card>
        ) : (
          <Card className="bg-gray-800/50 border-gray-700 p-8 text-center">
            <p className="text-gray-400">Start typing to search for music</p>
          </Card>
        )}
      </div>
    </div>
  );
}
