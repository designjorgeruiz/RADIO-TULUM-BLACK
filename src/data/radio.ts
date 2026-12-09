import { articles, type ArtistArticle } from "./magazine";
import { radioShows } from "./site";
import { assetPath } from "../utils/paths";
import type { ContentEntry, ContentRef, Performance, RadioCategory, Series } from "./content-model";

const legacyArtwork = (title: string) => radioShows.find((show) => show.title === title)?.image;

export const radioSections: { id: RadioCategory; label: string }[] = [
  { id: "current", label: "Current" },
  { id: "original-series", label: "Original Series" },
  { id: "live", label: "Live" },
  { id: "selectors", label: "DJs / Selectors" },
  { id: "archive", label: "Archive" }
];

const series = (slug: string, title: string, fields: Omit<Series, "id" | "kind" | "slug" | "title" | "href" | "format">): Series => ({
  id: `series:${slug}`, kind: "series", slug, title, href: `/radio/${slug}`, format: "radio show", ...fields
});

export const currentRadio = [
  series("journey-of-a-life-through-music", "Journey of a Life Through Music", {
    verification: "verified", status: "current", radioCategory: "current",
    description: "A guest chooses the records that mark a life. The music guides the conversation through the people, places and moments that shaped them.",
    relationships: [{ kind: "host", target: "person:the-deep" }, { kind: "related", target: "series:journey-archive" }]
  }),
  series("center-of-gravity", "Center of Gravity", {
    verification: "verified", status: "current", radioCategory: "current",
    description: "Music, ideas and conversation orbiting the thing at the centre."
  }),
  series("jazz-night", "Jazz Night — Live at Radio Tulum", {
    verification: "verified", status: "current", radioCategory: "current",
    description: "A live programme where local and visiting musicians meet through standards, original music and improvisation. Recorded performances become part of the station’s jazz archive.",
    categories: ["Jazz"], relationships: [{ kind: "venue", target: "place:radio-tulum" }]
  }),
  series("a-crate-full-of-records", "A Crate Full of Records", {
    verification: "verified", status: "current", radioCategory: "current",
    description: "One person brings one crate. The records they bring into the room determine the direction of the programme.",
    categories: ["Vinyl"], relationships: [{ kind: "related", target: "place:listening-room" }]
  })
];

const historical = (slug: string, title: string, fields: Partial<Series> = {}) => series(slug, title, {
  verification: "verified", status: "historical", radioCategory: "original-series", ...fields
});

export const originalRadio = [
  historical("journey-archive", "Journey of a Life Through Music — Archive", {
    description: "Earlier conversations from the station’s series about the records that shape a life.",
    relationships: [{ kind: "related", target: "series:journey-of-a-life-through-music" }]
  }),
  historical("artist-id", "Artist ID", {
    description: "Radio Tulum’s archive of artist portraits and conversations.",
    relationships: [{ kind: "related", target: "story:nacho-arimany" }]
  }),
  historical("identity", "Identity", { description: "Conversations on identity, from Mexico and Tulum to religion, technology and media." }),
  historical("all-as-one", "All As One", {
    description: "Sam Gordon’s archive series on people, art, community and sustainability in Tulum.",
    cover: legacyArtwork("All As One"), relationships: [{ kind: "host", target: "person:sam-gordon" }]
  }),
  historical("happy-news", "Happy News", {
    description: "An original Radio Tulum series with Karo Lezama.",
    relationships: [{ kind: "host", target: "person:karo-lezama" }]
  }),
  historical("strong-woman", "Strong Woman", { description: "An archive series on women’s identity and feminist voices." }),
  historical("for-the-record", "For the Record", {
    description: "Long-form conversations about culture and contemporary life, including a series on originality, art and authorship.",
    relationships: [{ kind: "host", target: "person:the-deep" }]
  }),
  historical("lookback", "Lookback", {
    description: "An archive series revisiting the work of artists including Bob Dylan, Leonard Cohen, Patti Smith, David Bowie and Prince.",
    cover: legacyArtwork("Lookback")
  }),
  historical("awake", "Awake", {
    description: "A historical Radio Tulum programme preserved in the station’s archive.",
    cover: legacyArtwork("Awake"), relationships: [{ kind: "related", target: "person:the-deep" }]
  }),
  historical("berlin-connection", "Berlin Connection", { description: "An original archive series featuring Raz Ohara, Haik and Temple Haze." }),
  historical("silent-anecdote", "Silent Anecdote", { description: "An original archive series featuring Prakash, Diego Tauri and Rosen / Tektik." }),
  historical("radio-tulum-talks", "Radio Tulum Talks", { description: "Conversations from the station’s original programming archive." })
];

export const selectorShows = ["House Secrets", "Electroplasm", "Controlla", "A Tribe Called Sweat", "House Music"].flatMap((title) => {
  const artwork = radioShows.find((show) => show.title === title);
  if (!artwork) return [];
  const slug = title.toLowerCase().replaceAll(" ", "-");
  return [historical(slug, title, {
    radioCategory: "selectors", cover: artwork.image, categories: [artwork.category],
    description: "Historical radio programme artwork from the Radio Tulum archive.",
    relationships: title === "Electroplasm" ? [{ kind: "guest", target: "person:filipa-lazary" }, { kind: "related", target: "story:live-at-the-station" }] : []
  })];
});

export const archiveEpisodes: ContentEntry[] = [
  ["lookback-bob-dylan", "Bob Dylan"],
  ["lookback-leonard-cohen", "Leonard Cohen"],
  ["lookback-patti-smith", "Patti Smith"],
  ["lookback-david-bowie", "David Bowie"],
  ["lookback-prince", "Prince"]
].map(([slug, title]) => ({
  id: `episode:${slug}`, kind: "episode", slug, title: `Lookback · ${title}`,
  href: `/radio/lookback#${slug}`, verification: "verified",
  relationships: [{ kind: "programme", target: "series:lookback" }]
}));

const additionalPeople = [
  ["mezcalona", "Mezcalona"], ["nino-arbol", "Niño Árbol"], ["luzius", "Luzius"], ["facu-laion", "Facu Laion"]
] as const;

const performance = (slug: string, title: string, fields: Partial<Performance> = {}): Performance => ({
  id: `performance:${slug}`, kind: "performance", slug, title,
  href: `/radio/${slug}`, verification: "verified", format: "live performance", ...fields
});

const featuredPerformances = articles.filter((article): article is ArtistArticle => article.format === "artist-profile")
  .map((article) => performance(`${article.slug}-live`, article.profile.name, {
    description: article.profile.live.body.en, cover: article.hero, date: article.profile.live.isoDate,
    year: article.profile.live.isoDate ? Number(article.profile.live.isoDate.slice(0, 4)) : undefined,
    media: article.profile.live.videoUrl ? [
      { kind: "video", src: article.profile.live.videoUrl, label: `${article.profile.name} · Radio Tulum performance video`, poster: article.profile.live.videoPosterUrl }
    ] : [],
    relationships: [
      { kind: "artist", target: `person:${article.slug}` },
      { kind: "venue", target: "place:radio-tulum" },
      { kind: "related", target: `story:${article.slug}` }
    ]
  }));

export const livePerformances = [
  performance("bole-live", "Bolé", {
    description: "Bolé appears in the Radio Tulum live archive. This artwork survives from the station’s original site.",
    cover: legacyArtwork("Bole"), relationships: [{ kind: "artist", target: "person:bole" }]
  }),
  ...featuredPerformances,
  performance("mezcalona-live", "Mezcalona", {
    description: "Mezcalona brought country blues into the studio for a live album produced by the station.",
    relationships: [{ kind: "artist", target: "person:mezcalona" }, { kind: "related", target: "story:live-at-the-station" }]
  }),
  performance("mad-professor-2017", "Mad Professor", {
    year: 2017, description: "A live entry from the station’s 2017 event archive.",
    relationships: [{ kind: "artist", target: "person:mad-professor" }]
  }),
  performance("nino-arbol-and-luzius", "Niño Árbol & Luzius", {
    format: "DJ set", description: "A back-to-back set at Damajuana, documented in the station’s archive.",
    relationships: [
      { kind: "artist", target: "person:nino-arbol" }, { kind: "artist", target: "person:luzius" },
      { kind: "venue", target: "place:damajuana" }, { kind: "related", target: "story:live-at-the-station" }
    ]
  })
];

export const radioDrafts: ContentEntry[] = [
  series("1959", "1959 — A Year in Jazz", {
    verification: "draft", status: "in_development", radioCategory: "current", categories: ["Jazz"],
    relationships: [{ kind: "related", target: "place:listening-room" }, { kind: "related", target: "story:1959" }]
  }),
  ...([
    ["los-sonex", "Los Sonex"], ["snowapple", "Snowapple"], ["brother-and-sister", "Brother and Sister"],
    ["vanessa-emperatriz", "Vanessa Emperatriz"], ["ayan", "Ayan"], ["organic-monster", "Yan Rhodes / Organic Monster"],
    ["boom-orchestra", "Boom Orchestra"], ["cuervo-cuervo", "Cuervo Cuervo"], ["gabo-gonzalez", "Gabo Gonzalez"],
    ["thomas-aristemunio", "Thomas Aristemunio"], ["peter-distefano", "Peter DiStefano"]
  ] as const).map(([slug, title]) => performance(`${slug}-live`, title, {
    verification: "needs_verification",
    cover: slug === "organic-monster" ? legacyArtwork("Organic Monster") : undefined
  }))
];

export const radioPeople: ContentEntry[] = [
  {
    id: "person:the-deep", kind: "person", slug: "the-deep", title: "The Deep", verification: "verified",
    description: "The Deep is the identity of Mandeep Bhatia, founder of Radio Tulum, in his work as a host, author and music selector.",
    cover: assetPath("/assets/About Section Photos/mandeep-editorial-black.png"),
    coverAlt: "Editorial portrait of Mandeep Bhatia",
    href: "/people/the-deep",
    relationships: [{ kind: "collection", target: "collection:the-deep" }]
  },
  ...([
    ["sam-gordon", "Sam Gordon"], ["karo-lezama", "Karo Lezama"], ["bole", "Bolé"],
    ["mad-professor", "Mad Professor"], ["filipa-lazary", "Filipa Lazary"], ...additionalPeople
  ] as const).map(([slug, title]) => ({ id: `person:${slug}` as const, kind: "person" as const, slug, title, verification: "verified" as const })),
  ...articles.filter((article): article is ArtistArticle => article.format === "artist-profile").map((article) => ({
    id: `person:${article.slug}` as const, kind: "person" as const, slug: article.slug,
    title: article.profile.name, verification: "verified" as const, href: `/magazine/${article.slug}`
  }))
];

export const programmeLinks: Partial<Record<string, ContentRef>> = {
  "All As One": "series:all-as-one", Lookback: "series:lookback", Awake: "series:awake",
  "House Secrets": "series:house-secrets", Electroplasm: "series:electroplasm",
  Controlla: "series:controlla", "A Tribe Called Sweat": "series:a-tribe-called-sweat",
  "House Music": "series:house-music", "EWM — Crate-Full of Records": "series:a-crate-full-of-records"
};
