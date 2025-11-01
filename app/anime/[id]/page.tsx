"use client"

import { use, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { MOCK_ANIME } from "@/lib/mock-anime-data"

interface AnimeDetailPageProps {
  params: Promise<{ id: string }>
}

export default function AnimeDetail({ params }: AnimeDetailPageProps) {
  const { id } = use(params)

  const anime = useMemo(() => {
    return MOCK_ANIME.find((a) => a.id === Number(id))
  }, [id])

  if (!anime) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background flex flex-col items-center justify-center">
          <p className="text-lg text-muted mb-4">Anime not found</p>
          <Link href="/" className="text-primary hover:underline">
            Back to home
          </Link>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <Link href="/" className="text-primary hover:underline mb-6 inline-block">
            ← Back to home
          </Link>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="relative w-full h-96 rounded-lg overflow-hidden mb-4">
                <Image src={anime.imageUrl || "/placeholder.svg"} alt={anime.title} fill className="object-cover" />
              </div>
              <div className="card">
                <p className="text-sm text-muted">Rating</p>
                <p className="text-2xl font-bold text-accent">⭐ {anime.score}</p>
              </div>
            </div>

            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold mb-2">{anime.title}</h1>
              <p className="text-muted mb-6">{anime.titleJapanese}</p>

              <div className="card mb-6">
                <h2 className="text-xl font-semibold mb-4">Synopsis</h2>
                <p className="text-base leading-relaxed">{anime.synopsis}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="card">
                  <p className="text-sm text-muted">Episodes</p>
                  <p className="text-2xl font-bold">{anime.episodes}</p>
                </div>
                <div className="card">
                  <p className="text-sm text-muted">Status</p>
                  <p className="text-2xl font-bold">{anime.status}</p>
                </div>
                <div className="card">
                  <p className="text-sm text-muted">Type</p>
                  <p className="text-2xl font-bold">{anime.type}</p>
                </div>
                <div className="card">
                  <p className="text-sm text-muted">Year</p>
                  <p className="text-2xl font-bold">{anime.year}</p>
                </div>
              </div>

              <div className="card mb-6">
                <p className="text-sm text-muted mb-2">Genres</p>
                <div className="flex flex-wrap gap-2">
                  {anime.genres.map((genre) => (
                    <span key={genre} className="bg-primary/20 text-primary px-3 py-1 rounded-lg text-sm">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card">
                <p className="text-sm text-muted mb-2">Content Rating</p>
                <p className="text-lg font-semibold">{anime.rating}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
