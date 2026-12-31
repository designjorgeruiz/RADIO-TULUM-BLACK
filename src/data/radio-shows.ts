/** Radio Shows: the programmes on /radio-shows, in page order. Shows taken off the page are in `radio-shows-archive.ts`. */
export type ShowEpisode = {
  /** Last part of the link. Also the file name for an episode cover, see src/assets/show-covers/README.md. */
  id: string;
  title: string;
  detail: string;
  /** Seconds. */
  duration: number;
  platform: "SoundCloud" | "Mixcloud";
  /** What the platform's player loads: an API URL on SoundCloud, a path on Mixcloud. */
  source: string;
  url: string;
  /** Artwork published with the recording, used until a cover is added to the site. */
  artwork: string;
};

export type ShowProgramme = {
  id: string;
  title: string;
  description?: string;
  /** Each episode has artwork of its own, so the cover changes with the episode. */
  episodeArt?: boolean;
  /** Without a cover file, show four episode covers together. */
  coverMosaic?: boolean;
  episodes: ShowEpisode[];
};

/** Radio Tulum's SoundCloud account. In Safari one player holds all its public tracks. */
export const soundcloudCatalog = "https://api.soundcloud.com/users/239656069";

function soundcloud(path: string, api: string, title: string, detail: string, duration: number, artwork: string, secretToken?: string): ShowEpisode {
  return {
    // Private tracks carry their share token as the last path segment.
    id: path.split("/").filter((part) => part !== secretToken).at(-1)!,
    title, detail, duration, platform: "SoundCloud",
    source: `https://api.soundcloud.com/${api}${secretToken ? `?secret_token=${secretToken}` : ""}`,
    url: `https://soundcloud.com/${path}`,
    artwork: `https://i1.sndcdn.com/${artwork}-t500x500.jpg`
  };
}

function mixcloud(path: string, title: string, detail: string, duration: number, artwork: string): ShowEpisode {
  return {
    // Plain letters only: accents in file names differ between Mac and Linux.
    id: decodeURIComponent(path.split("/").at(-1)!).normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
    title, detail, duration, platform: "Mixcloud",
    source: `/${decodeURIComponent(path)}/`,
    url: `https://www.mixcloud.com/${path}/`,
    artwork: `https://thumbnailer.mixcloud.com/unsafe/600x600/extaudio/${artwork}`
  };
}

export const showProgrammes: ShowProgramme[] = [
  {
    id: "hang-with-me",
    title: "Hang With Me",
    description: "Wednesday nights at the Radio Tulum Hotel. Season 1.",
    episodeArt: true,
    episodes: [
      soundcloud("radiotulum/hang-with-me-s01e16-angelo-valenz", "tracks/1029180466", "Angelo Valenz", "S01E16", 3074, "artworks-6AyAnHvYaRGGUuJG-pUhVNw"),
      soundcloud("radiotulum/hang-with-me-s01e16-isaac-soto", "tracks/1029186685", "Isaac Soto", "S01E16", 6509, "artworks-yxLaYDhcffyPjIon-gpqQUQ"),
      soundcloud("radiotulum/hang-with-me-s01e17-corcuera", "tracks/1024096288", "Corcuera B2B Brieela", "S01E17", 4839, "artworks-kJNZi2C7avDxU68P-ffRrYA"),
      soundcloud("radiotulum/hang-with-me-s01e17-neo-human", "tracks/1024088902", "Neo Human", "S01E17", 6425, "artworks-nsHcPeZxbcOR4isk-GctnMg"),
      soundcloud("radiotulum/hwm-24mar21-dj-ignacio-master", "tracks/1024096339", "DJ Ignacio", "S01E18", 9919, "artworks-a0bKXX7uqzUfs9fC-4JX8og"),
      soundcloud("radiotulum/hang-with-me-s01e18-padre", "tracks/1024096321", "Padre Bless", "S01E18", 10328, "artworks-pbMUWwlJqld9yF19-6zmngg"),
      soundcloud("radiotulum/hang-with-me-s01e18-yeah-baby", "tracks/1024096303", "Yeah Baby", "S01E18", 3113, "artworks-WpqYanBYY3dXOjUO-J1S7GQ")
    ]
  },
  {
    id: "awake",
    title: "Awake",
    description: "Created and hosted by Mandeep.",
    episodes: [
      mixcloud("mandeep-bhatia/the-awake-show-created-and-hosted-by-mandeep", "Anette M. on meditation", "S01E01", 7374, "9/8/6/3/6267-e434-4196-8080-e87d762eedb3"),
      mixcloud("mandeep-bhatia/the-awake-show-created-and-hosted-by-mandeep-s01e02-kate", "Kate & Grand Maharishi on Buddhism", "S01E02", 3615, "0/e/b/1/57bb-a502-47f0-b596-2b3df7f49120"),
      mixcloud("mandeep-bhatia/the-awake-show-created-and-hosted-by-mandeep-s01e03", "Rhiannon on gut health", "S01E03", 4504, "2/6/3/4/754d-0a53-4a40-8c9d-8c42f31b14cb"),
      mixcloud("mandeep-bhatia/the-awake-show-created-and-hosted-by-mandeep-s01e04-with-maia-unityma", "Maia “Unity”", "S01E04", 6551, "f/d/0/7/be2c-77c6-492a-a6ef-7c5ad3e007c1"),
      soundcloud("radiotulum/awake-show-s3-e01-1/s-aCmkPLO4rE4", "tracks/1120857574", "The Deep’s Awake Show", "S03E01", 7231, "artworks-nuZxnmzdeIyf3yds-EOXEoA", "s-aCmkPLO4rE4"),
      soundcloud("radiotulum/awake-show-s3-e02/s-mUqOtNAlnOg", "tracks/1120856089", "The Deep’s Awake Show", "S03E02", 7681, "artworks-nuZxnmzdeIyf3yds-EOXEoA", "s-mUqOtNAlnOg"),
      soundcloud("radiotulum/awake-show-s3-e03/s-hX09N4Qchk1", "tracks/1120856077", "The Deep’s Awake Show", "S03E03", 7198, "artworks-nuZxnmzdeIyf3yds-EOXEoA", "s-hX09N4Qchk1")
    ]
  },
  {
    id: "favorites",
    title: "Favorites",
    description: "Live acts, sessions and DJ sets the station keeps coming back to.",
    episodeArt: true,
    coverMosaic: true,
    episodes: [
      soundcloud("radiotulum/metrika-live-act-live-at-boheme-tulum-radio-tulum", "tracks/534644664", "Metrika", "Live act at Bohème", 6112, "artworks-000445848075-8wezy1"),
      soundcloud("radiotulum/matanza-hibrid", "tracks/381252545", "Matanza", "Hybrid set", 11361, "artworks-000282891155-jbvtjj"),
      soundcloud("radiotulum/mezcalona-full-interview-session", "tracks/275062478", "Mezcalona", "Interview + session", 5380, "artworks-000173640354-7r3gu9"),
      soundcloud("radiotulum/sets/mogo-mogo-live-from-batey", "playlists/241481856", "Mogo Mogo", "Live from Batey · 4 tracks", 1906, "artworks-000171534160-tiri36"),
      soundcloud("radiotulum/hang-with-me-s01e16-ninetoes", "tracks/1029194416", "Ninetoes", "Hang With Me · S01E16", 7377, "artworks-H2k5UylF8bNYRmiz-EQ5z5w"),
      soundcloud("radiotulum/dj-robin-schellenberg-live-at-the-radio-tulum-studios", "tracks/1582312635", "Robin Schellenberg", "Live at the Radio Tulum Studios", 3625, "artworks-u5uHj52VwZI80vKN-cp6m9w"),
      mixcloud("RADIOTULUM/nino-arbol-luzius-ssensorial-live-from-damajuana-mezcaleria-tulum-_-part-1", "Niño Árbol + Luzius", "Live from Damajuana · Part 1", 7189, "b/f/5/7/3583-eaef-450e-954d-d8e21acf690f"),
      mixcloud("RADIOTULUM/ni%C3%B1o-arbol-luzius-ssensorial-live-from-damajuana-part-2", "Niño Árbol + Luzius", "Live from Damajuana · Part 2", 4398, "1/b/d/3/f0d9-0024-444d-b17d-25757c5afec2"),
      mixcloud("RADIOTULUM/rt-presents-djoao-live-set-at-radio-tulum", "DJ Oao", "Sunset Splash · Live set", 1930, "6/4/9/c/0190-488a-4d09-918d-9f7dea674112"),
      mixcloud("RADIOTULUM/radio-tulum-presents-afrohouse-techno-with-eli-fola-20201216-0015", "Afrohouse + Techno", "Eli Fola", 5949, "6/9/5/4/810c-fe39-48a8-b890-55d178caf796"),
      soundcloud("radiotulum/raz-ohara-and-okazi-live-act-in-boheme", "tracks/417990004", "Raz Ohara and Okazi", "Live act at Bohème", 6448, "artworks-000322336944-7c3o9p"),
      soundcloud("radiotulum/sakro", "tracks/418056576", "Sakro", "DJ set at Bohème", 4611, "artworks-000322455060-znkts7"),
      mixcloud("RADIOTULUM/radio-tulum-presents-tech-afrique-with-eli-fola-and-friends-20210214-0021", "Tech Afrique", "Eli Fola and friends", 7780, "0/8/b/5/02f5-fbee-4b10-b6ce-eb6ae620ee91"),
      soundcloud("radiotulum/dj-risa", "tracks/495908730", "DJ Risa", "DJ set", 8767, "artworks-000400649796-uz4wjr"),
      soundcloud("renato-gvs/4u-1", "tracks/349514065", "Renato GVS", "4U", 278, "artworks-000249728153-aqsl9j")
    ]
  },
  {
    id: "tribe-called-sweat",
    title: "A Tribe Called Sweat",
    description: "House music with DJ DeathxRowe.",
    episodes: [
      mixcloud("RADIOTULUM/radio-tulum-house-music-dj-deathrowe-episod-9", "House Music", "Episode 9", 3827, "3/c/8/a/c014-eea6-442c-964f-d85ee23f7847"),
      mixcloud("RADIOTULUM/radio-tulum-house-music-w-dj-deathxrowe-episode-10", "House Music", "Episode 10", 3595, "3/3/d/e/36b1-0fd1-4b00-9dba-f9f198fa4660"),
      mixcloud("RADIOTULUM/radio-tulum-house-music-w-dj-deathxrowe-episode-11", "House Music", "Episode 11", 3595, "9/1/8/e/7044-5a24-49cf-b7c8-370254e10d5c"),
      mixcloud("RADIOTULUM/radio-tulum-house-music-w-dj-deathxrowe-episod13", "House Music", "Episode 13", 3056, "d/c/f/4/3bc4-7681-4db6-bbad-93d09901e376"),
      mixcloud("RADIOTULUM/radio-tulum-house-music-w-dj-deathxrowe-episod-16", "House Music", "Episode 16", 4030, "8/9/c/c/a26b-97e4-4f6f-8308-87618c772ec6")
    ]
  },
  {
    id: "crate-full-of-records-s1",
    title: "Crate Full of Records",
    description: "Season 1. The vinyl experience series, with EWM.",
    episodes: [
      mixcloud("RADIOTULUM/ewm-episode-1", "EWM", "Episode 1", 3612, "2/7/7/5/9078-fe09-417f-ab15-2e29cea3423f"),
      mixcloud("RADIOTULUM/live-from-tac-musical-gathering", "EWM", "Live from TAC Musical Gathering", 3712, "b/7/0/8/5218-a7f0-4005-b99d-978bb572a729"),
      mixcloud("RADIOTULUM/ewm-italian-volume-1", "EWM", "Italian Volume 1", 3595, "0/9/a/f/0027-ecf8-45d0-8740-742c1bec1ecd"),
      mixcloud("RADIOTULUM/crate-full-of-records-w-ewm-mandeep-episode-7", "EWM & Mandeep", "Episode 7", 3595, "9/b/0/4/8189-fe3b-4221-8fdc-bb3aa7783508")
    ]
  },
  {
    id: "crate-full-of-records-s2",
    title: "Crate Full of Records",
    description: "Season 2. A rare collection of funk and jazz, with EWM.",
    episodes: [
      mixcloud("RADIOTULUM/crate-full-of-records-w-ewm-mandeep-episod-4", "EWM & Mandeep", "Episode 4", 3519, "d/6/e/2/b97b-4c99-4906-8162-22ab583d11b1"),
      mixcloud("RADIOTULUM/crate-full-of-records-w-ewm-mandeep-episode-5", "EWM & Mandeep", "Episode 5", 3595, "3/5/f/e/f324-a6fe-4a00-86fb-7f4d8f51a443"),
      mixcloud("RADIOTULUM/crate-full-of-records-w-ewm-mandeep-episod-6", "EWM & Mandeep", "Episode 6", 3595, "9/e/6/9/b900-9458-481a-af58-cb8a3d42d564")
    ]
  },
  {
    id: "duanes-world-s1",
    title: "Duane’s World",
    description: "Season 1 selection. Around the world in house DJs.",
    episodes: [
      mixcloud("RADIOTULUM/around-the-world-in-house-djs-duanes-world-episode-2", "Duane’s World", "Episode 1", 2906, "9/c/3/b/93f3-7ee9-49f5-898a-31ed246bab50"),
      mixcloud("RADIOTULUM/arround-the-world-in-house-djs-duanes-world-episode-2", "Duane’s World", "Episode 2", 3536, "8/7/8/b/a02d-7f24-458c-998d-89e8a63f1567")
    ]
  },
  {
    id: "duanes-world-s2",
    title: "Duane’s World",
    description: "Season 2 selection.",
    episodes: [
      mixcloud("RADIOTULUM/arround-the-world-in-house-djs-duanes-world-episode-3", "Duane’s World", "Episode 3", 4388, "7/0/6/2/ce41-8a42-4686-b469-2505998f5dbf"),
      mixcloud("RADIOTULUM/radio-tulums-duanes-world-s02-e01-with-alejandro-wolf", "Alejandro Wolf", "S02E01", 2698, "9/f/f/4/c670-8cd8-4957-9f21-ecaab4faad02")
    ]
  },
  {
    id: "grand-maharishi",
    title: "Grand Maharishi",
    description: "Radio Tulum exclusives.",
    episodes: [
      mixcloud("RADIOTULUM/grandmaharishi-episod-1", "Grand Maharishi", "Episode 1", 2694, "0/e/1/b/7ebf-0934-44f3-bc56-1ae398ca4f16"),
      mixcloud("RADIOTULUM/grandmaharishi-episod-2", "Grand Maharishi", "Episode 2", 3753, "3/c/1/c/cf64-c8b3-4dcf-b1c4-c95660654c1b"),
      mixcloud("RADIOTULUM/grandmaharishi-episod-4", "Grand Maharishi", "Episode 4", 3662, "6/0/3/0/0931-b5da-49df-abdf-8587690f4c0f")
    ]
  },
  {
    id: "sunset-splash",
    title: "Sunset Splash",
    description: "DJ sets as the sun goes down.",
    episodes: [
      mixcloud("RADIOTULUM/radio-tulums-sunset-splash-live-at-boheme-s02e01-with-dj-nuno", "DJ Nuno", "S02E01 · Live at Bohème", 2998, "3/d/2/5/e5e9-0c36-4b0d-9e59-932d442e58df"),
      mixcloud("RADIOTULUM/radio-tulums-sunset-splash-live-at-boheme-s02e02-with-dj-kafkr", "DJ KAFKR", "S02E02 · Live at Bohème", 6186, "d/d/0/b/7fc3-7b63-41f1-99c9-db4c78af1054"),
      mixcloud("RADIOTULUM/rt-presents-djoao-live-set-at-radio-tulum", "DJ Oao", "Live set", 1930, "6/4/9/c/0190-488a-4d09-918d-9f7dea674112"),
      mixcloud("RADIOTULUM/dj-session-luzi-tudor-20210501-0159", "DJ Luzi Tudor", "DJ session", 10559, "c/b/f/3/94de-38dd-47e0-8697-a77a43d7d617")
    ]
  },
  {
    id: "the-deep",
    title: "The Deep",
    description: "Late Show, Eclectic Protest and Journey of a Life Through Music, by Mandeep.",
    episodeArt: true,
    episodes: [
      mixcloud("mandeep-bhatia/late-show-with-mandeep-aired-0411-rock-and-roll-show-for-anna", "Rock and Roll show — for Anna", "Late Show · 04.11", 7698, "1/7/2/3/c829-bb35-4ae5-bca6-1f32c6158485"),
      mixcloud("mandeep-bhatia/late-show-with-mandeep-aired-0412-the-attitude-70s-new-york", "The Attitude (70’s New York)", "Late Show · 04.12", 8023, "2/2/0/c/d0c7-36d1-45fa-9985-46271c3dd1a0"),
      mixcloud("mandeep-bhatia/late-show-with-mandeep-aired-0413-the-letters-of-love-and-ennui-folk-and-inspiration", "The Letters of Love and Ennui", "Late Show · 04.13", 8238, "3/8/2/c/94d1-d8a3-44b7-9d19-da6b1ea809d5"),
      mixcloud("mandeep-bhatia/mandeeps-eclectic-protest-selection-part-1", "Eclectic Protest", "Part 1 of 3", 3602, "2/2/c/1/c27f-76f1-45f5-aef1-5bd598558228"),
      mixcloud("mandeep-bhatia/mandeeps-eclectic-protest-selection-part-2", "Eclectic Protest", "Part 2 of 3", 2643, "c/8/b/b/344a-15cc-4f2f-8abf-29759b23f2d1"),
      mixcloud("mandeep-bhatia/editing-mandeeps-eclectic-protest-selection-part-3", "Eclectic Protest", "Part 3 of 3", 2945, "8/2/5/3/137d-d6b1-44d6-ae62-74973eb8cb06"),
      mixcloud("mandeep-bhatia/journey-of-a-life-through-music-s04e01-charlie-stuart-gay-recorded-live-at-radio-tulum-hotel", "Charlie Stuart Gay", "Journey of a Life Through Music · S04E01", 12631, "c/7/c/c/c695-11b8-4122-83fd-f67dfd5d52c3")
    ]
  }
];
