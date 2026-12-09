export type ContentKind =
  | "person" | "series" | "episode" | "performance" | "event"
  | "story" | "place" | "record" | "collection" | "archive" | "correspondence";

export type ContentRef = `${ContentKind}:${string}`;
export type Verification = "verified" | "needs_verification" | "draft";

export type ContentMedia =
  | { kind: "image"; src: string; alt: string }
  | { kind: "audio"; src: string; label: string }
  | { kind: "video"; src: string; label: string; poster?: string; captions?: string }
  | { kind: "link"; src: string; label: string };

export type ContentRelationship = {
  kind: "host" | "guest" | "artist" | "programme" | "venue" | "collection" | "event" | "related";
  target: ContentRef;
};

type Entry<K extends ContentKind> = {
  id: `${K}:${string}`;
  kind: K;
  slug: string;
  title: string;
  verification: Verification;
  description?: string;
  href?: string;
  cover?: string;
  coverAlt?: string;
  date?: string;
  year?: number;
  categories?: readonly string[];
  tags?: readonly string[];
  media?: readonly ContentMedia[];
  relationships?: readonly ContentRelationship[];
  seo?: { title?: string; description?: string };
};

export type RadioCategory = "current" | "original-series" | "live" | "selectors" | "archive";

export type Series = Entry<"series"> & {
  status: "current" | "historical" | "in_development";
  radioCategory: RadioCategory;
  format: "radio show" | "DJ set" | "live stream";
};

export type Performance = Entry<"performance"> & {
  format: "live performance" | "DJ set" | "live stream";
};

export type Event = Entry<"event"> & {
  startsAt?: string;
  endsAt?: string;
  format: "event" | "listening session";
  status: "scheduled" | "cancelled" | "archived";
};

export type RecordEntry = Entry<"record"> & {
  availability: "collection_only" | "listen" | "purchase" | "unconfirmed";
  artist?: string;
  releaseYear?: number;
  genre?: string;
  label?: string;
  price?: { amount: number; currency: string };
};

type Correspondence = Entry<"correspondence"> & {
  visibility: "private" | "public";
  permission: "pending" | "granted";
};

export type ContentEntry =
  | Series | Performance | Event | RecordEntry | Correspondence
  | Entry<"person"> | Entry<"episode"> | Entry<"story">
  | Entry<"place"> | Entry<"collection"> | Entry<"archive">;

export function isPublished(entry: ContentEntry) {
  return entry.verification === "verified" &&
    (entry.kind !== "correspondence" || (entry.visibility === "public" && entry.permission === "granted"));
}
