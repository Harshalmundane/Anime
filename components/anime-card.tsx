"use client"

import Image from "next/image"
import Link from "next/link"
import type { AnimeData } from "@/lib/mock-anime-data"

export function AnimeCard({ id, title, imageUrl, score, genres }: AnimeData) {
  return (
    <Link href={`/anime/${id}`}>
      <div className="card hover:border-primary transition cursor-pointer group">
        <div className="relative w-full h-60 mb-3 overflow-hidden rounded">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition"
          />
        </div>
        <h3 className="font-semibold text-white truncate">{title}</h3>
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-accent">⭐ {score.toFixed(1)}</span>
          <div className="flex gap-1 flex-wrap">
            {genres.slice(0, 2).map((genre) => (
              <span key={genre} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
