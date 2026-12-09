import type { ContentEntry, ContentMedia, ContentRef, Event, RecordEntry } from "./content-model";
import { isPublished } from "./content-model";
import { articles } from "./magazine";
import { archiveEpisodes, currentRadio, livePerformances, originalRadio, programmeLinks, radioDrafts, radioPeople, selectorShows } from "./radio";
import { radioShows } from "./site";
import { assetPath } from "../utils/paths";

type TimelineChapter = {
  period: string;
  title: string;
  description: string;
  related: ContentRef[];
  photographs?: Extract<ContentMedia, { kind: "image" }>[];
  future?: boolean;
};

export const timeline: TimelineChapter[] = [
  { period: "2015", title: "The First Address", description: "Radio Tulum began broadcasting from a two-room apartment in Tulum.", related: ["person:the-deep"] },
  { period: "2016", title: "Early Expansion", description: "The station moved through Tulum, bringing radio into venues, music performances and community programming.", related: ["story:december-2016", "story:history-of-rock-n-roll"] },
  { period: "2017", title: "Radio, Music, Film and Events", description: "Broadcasts, concerts, film and events ran alongside one another, including Bohème and Dhaba.", related: ["event:boheme-2017", "story:live-at-the-station", "performance:mad-professor-2017"] },
  { period: "2018", title: "Cultural Experiments", description: "The station kept bringing broadcasting, film screenings, music and performances into the same programme of activity.", related: ["story:art-of-the-airwaves"] },
  { period: "2019", title: "Original Programming", description: "Original series explored lives through music, artist portraits and questions of identity.", related: ["series:journey-archive", "series:artist-id", "series:identity"] },
  { period: "2020–2021", title: "Seven Days a Week", description: "Radio Tulum broadcast seven days a week while physical cultural spaces were disrupted.", related: ["series:for-the-record", "story:art-of-the-airwaves"] },
  { period: "2022–2023", title: "Radio Tulum Hotel", description: "The hotel gave the project another physical home for stays, poolside broadcasts and live music.", related: ["place:radio-tulum", "performance:camilo-nu-live"] },
  { period: "2024–2026", title: "Salón, Jazz, Cinema, Studio and The Listening Room", description: "Salón, cinema and poetry continued alongside live music, radio and new work around close listening.", related: ["story:poetry-slam", "story:cinema-nights", "series:jazz-night", "place:listening-room"] },
  { period: "2027", title: "Future Direction", description: "The vision for 2027 is to make more room for physical records, collective listening, studio sessions and the archive alongside digital radio.", related: ["collection:the-deep", "place:listening-room"], future: true }
];

export const listeningFormats = [
  { title: "1959 — A Year in Jazz", description: "A year in which several different futures for jazz emerged." },
  { title: "The 100 — Greatest According to Whom?", description: "Questions of selection, interpretation and omission in a recorded canon." },
  { title: "Big Band", description: "Swing, arranging and the sound of the big band." },
  { title: "Same Score, Different Mind", description: "Listen to the same work through different conductors and orchestras." },
  { title: "A History of Listening", description: "A listening history told through recordings from different traditions." },
  { title: "Modern / Avant", description: "Recordings that ask where music begins and ends." },
  { title: "Mexico on Record", description: "Mexican music heard through its recordings." },
  { title: "A Crate Full of Records", description: "The records one guest can fit into a single crate.", href: "/radio/a-crate-full-of-records" }
] satisfies { title: string; description: string; href?: string }[];

export const librarySubjects = ["Music", "Film", "Photography", "Art", "Literature", "Poetry", "History", "Philosophy", "Research"];

export const events: Event[] = [
  {
    id: "event:boheme-2017", kind: "event", slug: "boheme-2017", title: "Bohème 2017",
    verification: "verified", status: "archived", format: "event", year: 2017,
    href: "/magazine/boheme-2017", relationships: [{ kind: "related", target: "archive:boheme-photographs" }]
  },
  {
    id: "event:cinema-nights-2026", kind: "event", slug: "cinema-nights-2026", title: "Cinema Nights · 2026",
    verification: "verified", status: "archived", format: "event", year: 2026, href: "/magazine/cinema-nights",
    relationships: [{ kind: "venue", target: "place:radio-tulum" }]
  }
];
const recordCatalog: RecordEntry[] = [
  ["kind-of-blue", "Kind of Blue", "Miles Davis"],
  ["mingus-ah-um", "Mingus Ah Um", "Charles Mingus"],
  ["time-out", "Time Out", "Dave Brubeck"],
  ["the-shape-of-jazz-to-come", "The Shape of Jazz to Come", "Ornette Coleman"],
  ["giant-steps", "Giant Steps", "John Coltrane"]
].map(([slug, title, artist]) => ({
  id: `record:${slug}`, kind: "record", slug, title, artist,
  verification: "draft", availability: "unconfirmed", genre: "Jazz",
  relationships: [{ kind: "programme", target: "series:1959" }]
}));
export const records = recordCatalog.map((record): RecordEntry => ({
  ...record, href: `/vinyls/${record.slug}`
}));

const places: ContentEntry[] = [
  { id: "place:radio-tulum", kind: "place", slug: "radio-tulum", title: "The Space", href: "/the-space", verification: "verified" },
  { id: "place:salon", kind: "place", slug: "salon", title: "Radio Tulum Salón", href: "/the-space#salon", verification: "verified" },
  { id: "place:recording-studio", kind: "place", slug: "recording-studio", title: "Recording Studio", href: "/the-space#recording-studio", verification: "verified" },
  { id: "place:damajuana", kind: "place", slug: "damajuana", title: "Damajuana", verification: "verified" },
  { id: "place:listening-room", kind: "place", slug: "listening-room", title: "The Listening Room", href: "/listening-room", verification: "verified" }
];

const storyLinks: Partial<Record<string, ContentRef[]>> = {
  "camilo-nu": ["performance:camilo-nu-live"],
  "nacho-arimany": ["performance:nacho-arimany-live"],
  "boheme-2017": ["archive:boheme-photographs", "event:boheme-2017"],
  "poetry-slam": ["place:salon"],
  "bee-tulum-fashion": ["place:salon"],
  "cinema-nights": ["event:cinema-nights-2026", "place:radio-tulum"],
  "the-kitchen": ["place:radio-tulum"],
  "art-of-the-airwaves": ["series:lookback", "series:electroplasm"],
  "history-of-rock-n-roll": ["series:lookback", "place:listening-room"],
  "live-at-the-station": ["performance:mezcalona-live", "performance:nino-arbol-and-luzius", "person:facu-laion"]
};

const stories: ContentEntry[] = articles.map((article) => ({
  id: `story:${article.slug}`, kind: "story", slug: article.slug, title: article.title.en,
  description: article.dek.en, cover: article.hero, date: article.date, categories: [article.category.en],
  year: article.year ?? (/^\d{4}$/.test(article.date) ? Number(article.date) : undefined),
  verification: "verified", href: `/magazine/${article.slug}`,
  relationships: storyLinks[article.slug]?.map((target) => ({ kind: "related", target }))
}));

const draftStories: [string, string][] = [
  ["the-first-address", "The First Address"], ["dhaba", "Dhaba"], ["seven-days-a-week", "Seven Days a Week"],
  ["journey-of-a-life-through-music", "Journey of a Life Through Music"], ["artist-id", "Artist ID"],
  ["identity", "Identity"], ["for-the-record", "For the Record"],
  ["what-happened-between-the-shows", "What Happened Between the Shows"], ["1959", "1959 — A Year in Jazz"]
];

const archiveEntries: ContentEntry[] = [
  ...radioShows.filter((show) => show.title !== "Bole").map((show): ContentEntry => {
    const slug = show.image.split("/").at(-1)!.replace(/\.webp$/, "");
    const programme = programmeLinks[show.title];
    return {
      id: `archive:${slug}`, kind: "archive", slug, title: show.title, cover: show.image,
      date: show.date, year: show.date ? Number(show.date) : undefined, categories: [show.category],
      verification: "verified", href: `/radio#artwork-${slug}`,
      relationships: programme ? [{ kind: "programme", target: programme }] : []
    };
  }),
  {
    id: "archive:boheme-photographs", kind: "archive", slug: "boheme-photographs",
    title: "Bohème 2017 — photographs", year: 2017, categories: ["Photography"],
    cover: articles.find((story) => story.slug === "boheme-2017")?.hero,
    href: "/magazine/boheme-2017", verification: "verified",
    relationships: [{ kind: "related", target: "story:boheme-2017" }]
  }
];

export const collection: ContentEntry = {
  id: "collection:the-deep", kind: "collection", slug: "the-deep", title: "The Collection of The Deep",
  description: "Mandeep Bhatia’s music collection is a source for Radio Tulum programmes and collective listening at The Listening Room.",
  cover: assetPath("/assets/shop/radio-tulum-vinyls-card-2026-07.jpg"),
  href: "/listening-room#collection", verification: "verified",
  relationships: [{ kind: "related", target: "person:the-deep" }, { kind: "related", target: "place:listening-room" }]
};

export const correspondence = {
  title: "Typewriter Correspondence",
  description: "An editorial project for physical letters exchanged with artists, musicians, writers and collaborators."
};

export const content: ContentEntry[] = [
  ...radioPeople, ...currentRadio, ...originalRadio, ...selectorShows, ...livePerformances, ...radioDrafts, ...archiveEpisodes,
  ...places, ...stories, ...events, ...records, ...archiveEntries, collection,
  ...draftStories.map(([slug, title]) => ({
    id: `story:${slug}` as const, kind: "story" as const, slug, title, verification: "draft" as const
  }))
];

export const published = content.filter(isPublished);
const publishedById = new Map(published.map((entry) => [entry.id, entry]));

export function publishedEntry(id: ContentRef) {
  return publishedById.get(id);
}

export function relatedEntries(id: ContentRef) {
  const ownLinks = new Set(publishedEntry(id)?.relationships?.map(({ target }) => target));
  return published.filter((other) => other.id !== id &&
    (ownLinks.has(other.id) || other.relationships?.some(({ target }) => target === id)));
}

export const upcomingEvents = events
  .filter((event): event is Event & { startsAt: string } => isPublished(event) && event.status === "scheduled" &&
    typeof event.startsAt === "string" && /(?:Z|[+-]\d\d:\d\d)$/.test(event.startsAt) &&
    Number.isFinite(Date.parse(event.startsAt)))
  .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));

export const contentKinds: Record<ContentEntry["kind"], string> = {
  person: "Person", series: "Programme", episode: "Episode", performance: "Performance",
  event: "Event", story: "Magazine story", place: "Place", record: "Record",
  collection: "Collection", archive: "Archive object", correspondence: "Correspondence"
};
