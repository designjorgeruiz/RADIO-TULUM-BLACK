import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { showProgrammes, type ShowEpisode, type ShowProgramme } from "../data/radio-shows";

// Any image dropped in src/assets/show-covers is picked up by its file name.
const files = import.meta.glob<{ default: ImageMetadata }>("../assets/show-covers/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}", { eager: true });
const covers = new Map(Object.entries(files).map(([path, file]) => [path.split("/").at(-1)!.replace(/\.[^.]+$/, "").toLowerCase(), file.default]));

const names = new Set(showProgrammes.flatMap((show) => [show.id, ...show.episodes.map((episode) => episode.id.toLowerCase())]));
for (const name of covers.keys()) {
  if (!names.has(name)) console.warn(`[show-covers] "${name}" doesn't match any show. Names are listed in src/assets/show-covers/README.md`);
}

async function coverFile(id: string) {
  const file = covers.get(id.toLowerCase());
  return file && (await getImage({ src: file, width: 900, height: 900, fit: "cover", format: "webp" })).src;
}

/** Cover at rest: one image, or four when the show is a mosaic without a cover of its own. */
export async function programmeCovers(show: ShowProgramme) {
  const file = await coverFile(show.id);
  if (file) return [file];
  const art = await Promise.all(show.episodes.slice(0, show.coverMosaic ? 4 : 1).map(async (episode) => (await coverFile(episode.id)) ?? episode.artwork));
  return art;
}

/** Cover while an episode plays: its own file, then its own artwork, then the show's cover. */
export async function episodeCover(show: ShowProgramme, episode: ShowEpisode) {
  return (await coverFile(episode.id)) ?? (show.episodeArt ? episode.artwork : (await coverFile(show.id)) ?? episode.artwork);
}
