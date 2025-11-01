"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { AnimeCard } from "@/components/anime-card"
import { MOCK_ANIME, GENRE_OPTIONS } from "@/lib/mock-anime-data"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("All")

  // Filter anime based on search and genre
  const filteredAnime = useMemo(() => {
    return MOCK_ANIME.filter((anime) => {
      const matchesSearch = anime.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesGenre = selectedGenre === "All" || anime.genres.includes(selectedGenre)
      return matchesSearch && matchesGenre
    })
  }, [searchQuery, selectedGenre])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-6">Discover Anime</h1>

            {/* Search Bar */}
            <div className="mb-6">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anime..."
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Genre Filter */}
            <div className="flex flex-wrap gap-2">
              {GENRE_OPTIONS.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedGenre === genre
                      ? "bg-primary text-white"
                      : "bg-secondary border border-border text-white hover:border-primary"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {filteredAnime.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted">No anime found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredAnime.map((anime) => (
                <AnimeCard key={anime.id} {...anime} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
