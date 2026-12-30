import type { TvVideo } from "./site";

/**
 * Recordings and videos taken off the site on 2026-12-30, kept for a future archive.
 * No page shows them. `RecordedShows.astro` (search + series filter) can render `archivedShows`.
 */
export type RecordedShow = {
  title: string;
  detail: string;
  series: string;
  platform: "Mixcloud" | "YouTube" | "SoundCloud";
  url: string;
  embedUrl?: string;
};

function mixcloudShow(title: string, detail: string, series: string, slug: string, account = "RADIOTULUM"): RecordedShow {
  const path = `/${account}/${slug}/`;
  return {
    title, detail, series, platform: "Mixcloud",
    url: `https://www.mixcloud.com${path}`,
    embedUrl: `https://www.mixcloud.com/widget/iframe/?picture=1&light=0&feed=${encodeURIComponent(decodeURIComponent(path))}`
  };
}

// `path` is the SoundCloud permalink under the radiotulum account. The embed widget
// rejects private share links, so private tracks pass `privateTrack` (numeric track id
// + share token, both from SoundCloud's oEmbed) and `path` keeps the share link.
function soundcloudShow(
  title: string, detail: string, series: string, path: string,
  privateTrack?: { id: number; secretToken: string }
): RecordedShow {
  const url = `https://soundcloud.com/radiotulum/${path}`;
  const source = privateTrack
    ? `${encodeURIComponent(`https://api.soundcloud.com/tracks/${privateTrack.id}`)}&secret_token=${privateTrack.secretToken}`
    : encodeURIComponent(url);
  return {
    title, detail, series, platform: "SoundCloud",
    url,
    embedUrl: `https://w.soundcloud.com/player/?url=${source}&color=%23e39088&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=true`
  };
}

export const archivedShows: RecordedShow[] = [
  mixcloudShow("Outa Limits", "Stan Kolev and guests", "Radio Tulum Presents", "radio-tulum-live-20210313-0129"),
  mixcloudShow("Origenes — Love Prevail", "Rico Loop and Miganova", "Radio Tulum Presents", "radio-tulum-presents-origenes-love-prevail-with-rico-loop-and-miganova-20210212-0205"),
  mixcloudShow("Mandeep and the Aftermath", "Featuring Carn Crua", "Radio Tulum Presents", "radio-tulum-presents-mandeep-and-the-aftermath-featuring-carn-crua-20210105-0158"),
  mixcloudShow("House Music", "DeathxRowe · Episode 17", "House Music", "radio-tulum-house-music-deathxrowe-episod-17"),
  mixcloudShow("House Music", "DeathxRowe · Episode 18", "House Music", "radio-tulum-house-music-dj-deathxrowe-episod-18"),
  mixcloudShow("A Tribe Called Sweat", "Deathrowe · Episode 2", "A Tribe Called Sweat", "radio-tulum-deathrowe-a-tribe-called-sweat-episode-2"),
  mixcloudShow("A Tribe Called Sweat", "Deathrowe · Episode 1", "A Tribe Called Sweat", "radio-tulum-deathrowe-tribe-called-sweat-episode-1"),
  mixcloudShow("Raz Ohara", "Live from TAC Musical Gathering", "Live Sessions", "radio-tulum-live-from-tac-musical-gathering-raz-ohara"),
  mixcloudShow("Duane’s World", "Season 2 · Episode 2 · Sosho", "Duane’s World", "radio-tulums-duanes-world-s02-e02-with-sosho"),
  mixcloudShow("Origin", "Hosted by Dario Díaz", "Original Shows", "radio-tulums-origin-hosted-by-dario-diaz"),
  mixcloudShow("AWAKE", "Annette with Mandeep · Episode 1", "Original Shows", "awake-episode-1-annette-with-mandeep"),
  {
    title: "Esa Flais & Dimitri Berzerk", detail: "Radio Tulum presents", series: "Radio Tulum Presents",
    platform: "YouTube", url: "https://www.youtube.com/watch?v=TygBrfekKbA"
  },
  // SoundCloud — radiotulum account
  soundcloudShow("Crate Full of Records", "EWM & Mandeep · Episode 3 · Final Mix", "Crate Full of Records", "ewm-mandeep-ep-3-final-mix"),
  soundcloudShow("AWAKE", "Season 3 · Episode 1", "Original Shows", "awake-show-s3-e01/s-loNBezDd8Cm", { id: 1120857565, secretToken: "s-loNBezDd8Cm" }),
  soundcloudShow("Face to Face", "22 Feb 2021", "Original Shows", "face-to-face-22-feb-2021/s-YTWYgodw4Ur", { id: 1120856071, secretToken: "s-YTWYgodw4Ur" }),
  // Mixcloud — Mandeep's archive (the deep)
  mixcloudShow("Showcase: The Doors", "Created and hosted by Mandeep", "Original Shows", "showcase-the-doors-created-and-hosted-by-mandeep", "mandeep-bhatia"),
];

export const archivedTvVideos: TvVideo[] = [
  { id: "HguIUfkE4Y4", title: "Palatchi", subtitle: "Song 4", duration: 789 },
  { id: "hf5fJoJyJiQ", title: "Reptilia", subtitle: "Song 10", duration: 723 },
  { id: "TygBrfekKbA", title: "Esa Flais & Dimitri Berzerk", subtitle: "Radio Tulum presents", duration: 12819, youtubeOnly: true }
];
