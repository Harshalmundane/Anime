"use client"

import Link from "next/link"

export function Navbar() {
  return (
    <nav className="bg-secondary border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary">
          AnimeStream
        </Link>

        <div className="flex gap-4 items-center">
          <Link href="/" className="text-white hover:text-primary transition">
            Home
          </Link>
        </div>
      </div>
    </nav>
  )
}
