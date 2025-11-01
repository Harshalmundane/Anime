// Mock anime data for frontend-only display
export interface AnimeData {
  id: number
  title: string
  titleJapanese: string
  imageUrl: string
  score: number
  episodes: number
  status: string
  type: string
  year: number
  genres: string[]
  synopsis: string
  rating: string
}

export const MOCK_ANIME: AnimeData[] = [
  {
    id: 1,
    title: "Attack on Titan",
    titleJapanese: "進撃の巨人",
    imageUrl: "/attack-on-titan-anime.jpg",
    score: 8.5,
    episodes: 87,
    status: "Finished Airing",
    type: "TV",
    year: 2013,
    genres: ["Action", "Dark", "Drama"],
    synopsis:
      "Humanity has been decimated by the sudden appearance of Titanic monsters called Titans. Little is known about where they came from or why they are bent on consuming mankind. Friendless 16-year-old Eren Yeager is homeless and wants nothing more than revenge on the Titans.",
    rating: "R",
  },
  {
    id: 2,
    title: "Death Note",
    titleJapanese: "デスノート",
    imageUrl: "/death-note-anime.png",
    score: 8.6,
    episodes: 37,
    status: "Finished Airing",
    type: "TV",
    year: 2006,
    genres: ["Mystery", "Psychological", "Supernatural"],
    synopsis:
      "Yagami Light is an ace student who finds a supernatural notebook, the Death Note, by mere chance. Possession of the Death Note allows an individual to assure the death of anyone whose name is written in the book and the cause of death follows as long as it is plausible.",
    rating: "R",
  },
  {
    id: 3,
    title: "Demon Slayer",
    titleJapanese: "鬼滅の刃",
    imageUrl: "/demon-slayer-anime-group.png",
    score: 8.4,
    episodes: 55,
    status: "Ongoing",
    type: "TV",
    year: 2019,
    genres: ["Action", "Adventure", "Shonen"],
    synopsis:
      "Tanjiro sets out on the path of the Demon Slayer to save his sister and fight the demons that slaughtered his entire family.",
    rating: "PG-13",
  },
  {
    id: 4,
    title: "Steins;Gate",
    titleJapanese: "シュタインズ・ゲート",
    imageUrl: "/steins-gate-anime.png",
    score: 9.0,
    episodes: 24,
    status: "Finished Airing",
    type: "TV",
    year: 2011,
    genres: ["Sci-Fi", "Thriller", "Psychological"],
    synopsis:
      "Rintaro Okabe is a self-proclaimed mad scientist who believes that an unseen organization is plotting against him. Along with his friends, he works toward unraveling the mysteries behind a microwave that can send text messages to the past.",
    rating: "PG-13",
  },
  {
    id: 5,
    title: "One Piece",
    titleJapanese: "ワンピース",
    imageUrl: "/anime-pirate-crew.png",
    score: 8.8,
    episodes: 1000,
    status: "Ongoing",
    type: "TV",
    year: 1999,
    genres: ["Action", "Adventure", "Comedy"],
    synopsis:
      "As a child, Monkey D. Luffy was inspired to become a pirate by listening to the tales of the buccaneer Shanks. Shanks is the man who, in Luffy's eyes, was the mightiest pirate on the seas.",
    rating: "PG-13",
  },
  {
    id: 6,
    title: "Naruto",
    titleJapanese: "ナルト",
    imageUrl: "/anime-ninja.png",
    score: 8.2,
    episodes: 220,
    status: "Finished Airing",
    type: "TV",
    year: 2002,
    genres: ["Action", "Adventure", "Shonen"],
    synopsis:
      "Naruto Uzumaki wants to be the best ninja in the village and gain respect from the villagers. Though he is often looked down upon by the other villagers because of the Nine-tailed Fox sealed within him.",
    rating: "PG-13",
  },
  {
    id: 7,
    title: "Fullmetal Alchemist",
    titleJapanese: "鋼の錬金術師",
    imageUrl: "/fullmetal-alchemist-anime.jpg",
    score: 8.7,
    episodes: 64,
    status: "Finished Airing",
    type: "TV",
    year: 2005,
    genres: ["Action", "Adventure", "Drama"],
    synopsis:
      "Two brothers search for the Philosopher's Stone after an attempt to revive their deceased mother goes awry and leaves them in damaged physical forms.",
    rating: "PG-13",
  },
  {
    id: 8,
    title: "Cowboy Bebop",
    titleJapanese: "カウボーイビバップ",
    imageUrl: "/cowboy-bebop-anime.jpg",
    score: 8.9,
    episodes: 26,
    status: "Finished Airing",
    type: "TV",
    year: 1998,
    genres: ["Action", "Comedy", "Sci-Fi"],
    synopsis:
      "In 2071, roughly fifty years after an accident with a hyperspace gateway made the Earth almost uninhabitable, humanity has colonized most of the rocky planets and moons of the Solar System.",
    rating: "R",
  },
  {
    id: 9,
    title: "Neon Genesis Evangelion",
    titleJapanese: "新世紀エヴァンゲリオン",
    imageUrl: "/neon-genesis-evangelion-anime.jpg",
    score: 7.9,
    episodes: 26,
    status: "Finished Airing",
    type: "TV",
    year: 1995,
    genres: ["Action", "Sci-Fi", "Psychological"],
    synopsis:
      "Seele and Nerv have different agendas for humanity's perfection. Gendo Ikari seeks contact with an Angel to begin Instrumentality and absorb humanity into LCL.",
    rating: "R",
  },
  {
    id: 10,
    title: "Bleach",
    titleJapanese: "ブリーチ",
    imageUrl: "/bleach-anime-inspired.png",
    score: 7.8,
    episodes: 366,
    status: "Finished Airing",
    type: "TV",
    year: 2004,
    genres: ["Action", "Adventure", "Shonen"],
    synopsis:
      "Kurosaki Ichigo is a 15 year old boy that has an ability to see ghosts. Everything changes however, when he meets Kuchiki Rukia, a Soul Reaper on a special assignment.",
    rating: "PG-13",
  },
  {
    id: 11,
    title: "My Hero Academia",
    titleJapanese: "僕のヒーローアカデミア",
    imageUrl: "/my-hero-academia-anime.jpg",
    score: 8.0,
    episodes: 88,
    status: "Ongoing",
    type: "TV",
    year: 2016,
    genres: ["Action", "Adventure", "School"],
    synopsis:
      "Izuku Midoriya has dreamt of being a hero all his life. He is inspired by All Might, the number one hero. However, Izuku is one of the rare humans that do not have a Quirk.",
    rating: "PG-13",
  },
  {
    id: 12,
    title: "Code Geass",
    titleJapanese: "コードギアス",
    imageUrl: "/code-geass-anime.png",
    score: 8.1,
    episodes: 50,
    status: "Finished Airing",
    type: "TV",
    year: 2006,
    genres: ["Action", "Mecha", "Psychological"],
    synopsis:
      "Lelouch, an exiled prince of the Britannian Empire, is given a supernatural ability called Geass, which allows him to command anyone to obey him.",
    rating: "R",
  },
]

// Genre filter options
export const GENRE_OPTIONS = [
  "All",
  "Action",
  "Adventure",
  "Comedy",
  "Dark",
  "Drama",
  "Mecha",
  "Mystery",
  "Psychological",
  "School",
  "Sci-Fi",
  "Shonen",
  "Supernatural",
  "Thriller",
]
