import { assetPath } from "../utils/paths";

export type NavItem = {
  href?: string;
  label: string;
  external?: boolean;
  modal?: string;
};

export type InfoCard = {
  title: string;
  body: string;
  href?: string;
  cta?: string;
};

export const site = {
  name: "Radio Tulum",
  title: "An Independent Voice from Tulum.",
  description:
    "Radio Tulum is a not-for-profit community radio and production house broadcasting from Tulum with an independent voice across radio, film, events, and cultural collaborations.",
  tagline: "An Independent Voice",
  location: "Tulum Town, Quintana Roo, Mexico.",
  contactEmail: "radiotulum1@gmail.com",
  sponsorUrl: "https://paypal.me/radiotulum",
  playerUrl: "https://embed.radio.co/player/0db17f8.html",
  streamUrl: "https://streaming.radio.co/s510dd57df/listen",
  hotelUrl: "https://www.radiotulumhotel.com/",
  address: "Calle Sol Oriente, between Alfa & Jupiter, Tulum Town, Mexico",
  apps: {
    android: "https://play.google.com/store/apps/details?id=com.radioco.hc9b1afd",
    ios: "https://apps.apple.com/mx/app/radio-tulum/id1142229505"
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/radio-shows", label: "Radio Shows" },
    { href: "/the-space", label: "The Space" },
    { href: "/listening-room", label: "The Listening Room" },
    { href: "/shop", label: "Shop" },
    { href: "/magazine", label: "Magazine" },
    { label: "Contact", modal: "contact" }
  ] satisfies NavItem[],
  socials: {
    facebook: "https://www.facebook.com/radiotulum1/",
    instagram: "https://www.instagram.com/radiotulum/",
    mixcloud: "https://www.mixcloud.com/RADIOTULUM/",
    youtube: "https://www.youtube.com/@radiotulum6741"
  }
};

export const homeHighlights: InfoCard[] = [
  {
    title: "Live radio",
    body: "Tune into the station through the live stream or the official Radio Tulum apps and stay close to the frequency.",
    href: "/radio-shows",
    cta: "Listen now"
  },
  {
    title: "Production house",
    body: "Radio Tulum develops meaningful productions across music, film, TV, events, installations, and cultural programming.",
  },
  {
    title: "Community platform",
    body: "Run by artists, scientists, philosophers, misfits, and thinkers, the station stays rooted in collaboration and cultural dialogue.",
    href: "/engage",
    cta: "Bring a proposal"
  }
];

export const broadcastFormats: InfoCard[] = [
  {
    title: "Artist portraits",
    body: "Programs centered on singular voices, practices, and creative trajectories."
  },
  {
    title: "Talks",
    body: "Conversations and dialogues shaped around the contemporary human condition."
  },
  {
    title: "Investigations",
    body: "Research-led audio work that follows social, cultural, and philosophical questions."
  },
  {
    title: "Signature shows",
    body: "Recurring formats that define the tone and identity of the station."
  },
  {
    title: "Electronica",
    body: "Independent electronic selections, mixes, and genre-spanning listening sessions."
  }
];

export const productionServices: InfoCard[] = [
  {
    title: "Event consulting",
    body: "Curatorial direction and event strategy for cultural, branded, or independent productions."
  },
  {
    title: "Visual design",
    body: "Visual systems, spatial interventions, projection thinking, and design support."
  },
  {
    title: "Audio recording and mastering",
    body: "Recording support, broadcast capture, and audio finishing for live or produced formats."
  },
  {
    title: "Video and photography",
    body: "Editorial, documentary, event, and campaign-oriented moving image and still production."
  },
  {
    title: "Mapping and projections",
    body: "Orb projections, video mapping, VJ support, and immersive visual treatments."
  },
  {
    title: "Location and logistics",
    body: "Location scouting, coordination, equipment sourcing, and on-the-ground production support."
  }
];

export const spaceHighlights: InfoCard[] = [
  {
    title: "Town hotel and event base",
    body: "The Radio Tulum Hotel in Tulum Centro doubles as a boutique stay, event location, and production-friendly base."
  },
  {
    title: "Open-air courtyard",
    body: "A large courtyard and pool area support intimate gatherings, shoots, workshops, and hospitality-driven activations."
  },
  {
    title: "Flexible use",
    body: "Spaces can support accommodation, community events, production prep, and private cultural programming."
  }
];

export const hotelHighlights: InfoCard[] = [
  {
    title: "Four-bedroom boutique hotel",
    body: "A modern boutique stay with artistic design, created to host 10-14 guests in the heart of Tulum Town."
  },
  {
    title: "Open-air courtyard and pool",
    body: "A courtyard of more than 450 square meters with a swimming pool, designed for both hospitality and shared experiences."
  },
  {
    title: "Event-ready atmosphere",
    body: "Private chef, mixologist, live music, DJ sets, catering, video mapping, and production support can all be shaped around a stay."
  }
];

export type SpaceExperience = {
  category: string;
  title: string;
  body: string;
  amenities: string[];
  comingSoon?: boolean;
};

export const spaceExperiences: SpaceExperience[] = [
  {
    category: "Stay & Create",
    title: "Artist Residency",
    body: "Not a hotel for everyone — a boutique, hotel-style residency for musicians, writers, filmmakers, and researchers. Artist-shaped rooms in the heart of Tulum Town, for a night or a season, lived inside the station's daily practice.",
    amenities: ["Hotel-style suites & service", "Nightly to seasonal stays", "On-air collaborations", "Breakfast in the courtyard"]
  },
  {
    category: "Record",
    title: "Recording Studio",
    body: "A purpose-built room for capturing sound at the source — sessions, mixes, voices, and field recordings, finished to broadcast standard by the people who run the frequency.",
    amenities: ["Live room & vocal booth", "Analog and digital chains", "Broadcast-ready masters", "Engineer on request"],
    comingSoon: true
  },
  {
    category: "Eat & drink",
    title: "Restaurant & Bar",
    body: "The social heart of the property — a seasonal kitchen, craft cocktails and mezcal, vinyl selectors and live sessions drifting from the courtyard late into the night.",
    amenities: ["Seasonal kitchen", "Cocktails & mezcal", "Live music & vinyl nights", "Courtyard dining"]
  },
  {
    category: "Work",
    title: "Coworking",
    body: "Flexible desks and quiet corners for entrepreneurs, freelancers, and travelling teams — fast fibre, long tables, and a soundtrack curated by an actual radio station.",
    amenities: ["Day passes & memberships", "High-speed fibre", "Call-friendly corners", "Meeting table for teams"]
  },
  {
    category: "Unwind",
    title: "The Pool",
    body: "An open-air courtyard of more than 450 square metres built around the water — sun through the palms by day, projections and slow tempos after dark.",
    amenities: ["Open-air courtyard", "Sun loungers", "Poolside service", "Evening projections"]
  },
  {
    category: "Collect",
    title: "The Boutique",
    body: "A curated shop of things worth keeping — vinyl records and books from the station's library, original art, apparel, local makers, and limited editions you won't find elsewhere.",
    amenities: ["Vinyl & books", "Radio Tulum apparel", "Local products & art", "Limited editions"]
  }
];

export const spaceEventTypes = [
  "Weddings",
  "Corporate retreats",
  "Brand activations",
  "Product launches",
  "Photoshoots",
  "Film productions",
  "Private dinners",
  "Concerts",
  "Wellness retreats",
  "Workshops",
  "Creative residencies"
];

export const spaceEquipment = [
  "Professional speakers",
  "Projectors",
  "Lighting systems",
  "Cameras",
  "DJ equipment",
  "Turntables",
  "All-in-one sound systems",
  "Mixers",
  "Microphones"
];

export const spaceProServices: InfoCard[] = [
  {
    title: "Sound Engineer",
    body: "A station engineer to design, run, and mix the sound of your session or event — from intimate dinners to full concerts."
  },
  {
    title: "DJ",
    body: "Resident selectors from the Radio Tulum roster, matched to the mood of your gathering — sunrise, dinner, or dancefloor."
  },
  {
    title: "Private Chef",
    body: "Seasonal menus built around your table — long lunches, tasting dinners, and late suppers served in the courtyard."
  }
];

export const engageOptions: InfoCard[] = [
  {
    title: "Broadcast ideas",
    body: "Shows, guest mixes, interviews, and investigations that belong on an independent frequency."
  },
  {
    title: "Events and exhibitions",
    body: "Multidisciplinary gatherings, workshops, screenings, and installations in Tulum or beyond."
  },
  {
    title: "Research and co-creation",
    body: "Collaborations between artists, thinkers, scientists, and producers working through new questions."
  }
];

export const storeNotes: InfoCard[] = [
  {
    title: "Unisex T-shirt",
    body: "USD $20.00. 100% ring-spun cotton, pre-shrunk, shoulder-to-shoulder taping, and quarter-turned construction.",
    href: "https://www.radiotulum.com/store/p4/RADIO_TULUM_Short-Sleeve_Unisex_T-Shirt.html",
    cta: "Open product"
  },
  {
    title: "Eco tote bag",
    body: "USD $22.00. 100% certified organic cotton 3/1 twill, 16 × 14 1/2 × 5 in, open main compartment, 30 lb weight limit.",
    href: "https://www.radiotulum.com/store/p6/RADIO_TULUM_Eco_Tote_Bag.html",
    cta: "Open product"
  },
  {
    title: "Women's racerback tank",
    body: "USD $25.00. 50% polyester, 25% combed ring-spun cotton, 25% rayon, relaxed fit, side-seamed construction, racerback.",
    href: "https://www.radiotulum.com/store/p5/RADIO_TULUM_Women%27s_Racerback_Tank.html",
    cta: "Open product"
  }
];

export const investigationTopics = [
  "The digitalization of societal life",
  "Purpose, vision, and awakening",
  "Bridges between analog and digital",
  "Practical and theoretical sustainability",
  "Identity, its roots, and the process of redefining it"
];

export const sponsorLevels = ["$10", "$50", "$100", "$200", "$500", "or any amount that feels right"];

export type LibraryBook = {
  title: string;
  author: string;
  year: number;
  category: string;
  isbn: string;
};

export const libraryBooks: LibraryBook[] = [
  // Philosophy
  { title: "The Society of the Spectacle", author: "Guy Debord", year: 1967, category: "Philosophy", isbn: "9780942299793" },
  { title: "Ways of Seeing", author: "John Berger", year: 1972, category: "Art & Culture", isbn: "9780140135152" },
  { title: "The Poetics of Space", author: "Gaston Bachelard", year: 1958, category: "Philosophy", isbn: "9780807064733" },
  { title: "Simulacra and Simulation", author: "Jean Baudrillard", year: 1981, category: "Philosophy", isbn: "9780472065219" },
  { title: "Illuminations", author: "Walter Benjamin", year: 1968, category: "Philosophy", isbn: "9780805202410" },
  // Music & Sound
  { title: "Noise: The Political Economy of Music", author: "Jacques Attali", year: 1977, category: "Music", isbn: "9780816675685" },
  { title: "The Rest Is Noise", author: "Alex Ross", year: 2007, category: "Music", isbn: "9780312427719" },
  { title: "How Music Works", author: "David Byrne", year: 2012, category: "Music", isbn: "9780804188937" },
  { title: "Musicophilia", author: "Oliver Sacks", year: 2007, category: "Music", isbn: "9781400033539" },
  // Ecology & Nature
  { title: "The Mushroom at the End of the World", author: "Anna Lowenhaupt Tsing", year: 2015, category: "Ecology", isbn: "9780691178325" },
  { title: "Entangled Life", author: "Merlin Sheldrake", year: 2020, category: "Ecology", isbn: "9780525510314" },
  { title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", year: 2013, category: "Ecology", isbn: "9781571313560" },
  { title: "The Hidden Life of Trees", author: "Peter Wohlleben", year: 2015, category: "Ecology", isbn: "9781771642484" },
  // Literature
  { title: "One Hundred Years of Solitude", author: "Gabriel García Márquez", year: 1967, category: "Literature", isbn: "9780060883287" },
  { title: "Pedro Páramo", author: "Juan Rulfo", year: 1955, category: "Literature", isbn: "9780802133908" },
  { title: "Labyrinths", author: "Jorge Luis Borges", year: 1962, category: "Literature", isbn: "9780811200189" },
  { title: "The Master and Margarita", author: "Mikhail Bulgakov", year: 1967, category: "Literature", isbn: "9780143108566" },
  { title: "Invisible Cities", author: "Italo Calvino", year: 1972, category: "Literature", isbn: "9780156453806" },
  // Anthropology
  { title: "Tristes Tropiques", author: "Claude Lévi-Strauss", year: 1955, category: "Anthropology", isbn: "9780140252200" },
  { title: "The Gift", author: "Marcel Mauss", year: 1925, category: "Anthropology", isbn: "9780393320435" },
  { title: "Sapiens", author: "Yuval Noah Harari", year: 2011, category: "Anthropology", isbn: "9780062316097" },
  // Art
  { title: "The Shock of the New", author: "Robert Hughes", year: 1980, category: "Art & Culture", isbn: "9780394711997" },
  // Consciousness
  { title: "The Doors of Perception", author: "Aldous Huxley", year: 1954, category: "Consciousness", isbn: "9780061729072" },
  { title: "The Archaic Revival", author: "Terence McKenna", year: 1991, category: "Consciousness", isbn: "9780062506153" },
];

export const productionClients = [
  "Google",
  "Volkswagen",
  "MIT",
  "Art Basel",
  "Fashion Week NYC",
  "Katy Perry",
  "Karl Lagerfeld + Diet Coke",
  "Pininfarina",
  "Heineken"
];

/** day: 0 = Monday … 6 = Sunday; start/end = minutes from midnight (end may exceed 1440 when a show crosses midnight) */
export type ShowSlot = { day: number; start: number; end: number };

export type RadioShow = {
  title: string;
  category: string;
  image: string;
  description: string;
  /** Placeholder schedule shown in the show modal — replace with real programming times */
  schedule: string;
  /** Structured placeholder slots matching `schedule` — replace with the real programming grid */
  slots?: ShowSlot[];
  featured?: boolean;
  artists?: string;
  date?: string;
};

// Source-site image base — these images come bundled in /public/assets/source-site
const showImgBase = assetPath("/assets/source-site/uploads/8/1/1/6/81161752");

export const radioShows: RadioShow[] = [
  {
    title: "House Secrets",
    slots: [{ day: 4, start: 1080, end: 1200 }],
    schedule: "Fri · 6–8 PM",
    category: "House",
    image: `${showImgBase}/house-secrets.webp`,
    description:
      "Deep, soulful house passed hand to hand like a secret — warm basslines, late-afternoon grooves, and the records that never make the charts but always make the room."
  },
  {
    title: "Bossa Nova",
    slots: [{ day: 6, start: 600, end: 720 }],
    schedule: "Sun · 10 AM–12 PM",
    category: "World",
    image: `${showImgBase}/bossanova.webp`,
    description:
      "The gentle swing of Brazil — classic bossa, samba shadows, and modern interpretations drifting between Rio and the Caribbean coast."
  },
  {
    title: "Jazz It Up",
    slots: [{ day: 3, start: 1200, end: 1320 }],
    schedule: "Thu · 8–10 PM",
    category: "Jazz",
    image: `${showImgBase}/jazzitup.webp`,
    description:
      "Standards, deep cuts, and left turns — a session for horns, brushes, and blue notes, from smoky classics to the new jazz underground."
  },
  {
    title: "Electroplasm",
    slots: [{ day: 5, start: 1320, end: 1440 }],
    schedule: "Sat · 10 PM–12 AM",
    category: "Electronic",
    image: `${showImgBase}/electroplasm.webp`,
    description:
      "Electricity given form — synth experiments, deep electronica, and shape-shifting textures for listeners who like their frequencies uncharted."
  },
  {
    title: "Chaos & Destruction",
    slots: [{ day: 4, start: 1380, end: 1500 }],
    schedule: "Fri · 11 PM–1 AM",
    category: "Experimental",
    image: `${showImgBase}/chaos-destruction.webp`,
    description:
      "The beautiful noise at the edge of order — experimental sound, industrial fragments, and compositions that break things on purpose."
  },
  {
    title: "Fire",
    slots: [{ day: 0, start: 1080, end: 1140 }],
    schedule: "Mon · 6–7 PM",
    category: "Elements",
    image: `${showImgBase}/fire.webp`,
    description:
      "Part of the Elements series — combustion in sound. Percussion, heat, and intensity building from ember to blaze."
  },
  {
    title: "Earth",
    slots: [{ day: 1, start: 1080, end: 1140 }],
    schedule: "Tue · 6–7 PM",
    category: "Elements",
    image: `${showImgBase}/earth.webp`,
    description:
      "Part of the Elements series — grounded rhythms, organic instrumentation, and music that grows from the soil up."
  },
  {
    title: "Air",
    slots: [{ day: 2, start: 1080, end: 1140 }],
    schedule: "Wed · 6–7 PM",
    category: "Elements",
    image: `${showImgBase}/air.webp`,
    description:
      "Part of the Elements series — weightless pads, open atmospheres, and melodies carried on the breeze."
  },
  {
    title: "Water",
    slots: [{ day: 3, start: 1080, end: 1140 }],
    schedule: "Thu · 6–7 PM",
    category: "Elements",
    image: `${showImgBase}/water.webp`,
    description:
      "Part of the Elements series — fluid mixes that ripple, pool, and pull like the tide. The element that completes the cycle."
  },
  {
    title: "Orchestra",
    slots: [{ day: 6, start: 480, end: 600 }],
    schedule: "Sun · 8–10 AM",
    category: "Classical",
    image: `${showImgBase}/orchestra.webp`,
    description:
      "The symphonic hour — orchestral works, chamber pieces, and cinematic scores given the space and silence they deserve."
  },
  {
    title: "Community Hour",
    slots: [{ day: 0, start: 720, end: 780 }, { day: 2, start: 720, end: 780 }],
    schedule: "Mon & Wed · 12–1 PM",
    category: "Community",
    image: `${showImgBase}/communityhour.webp`,
    description:
      "The open microphone of Tulum Town — local voices, neighbourhood stories, announcements, and the conversations that hold a community together."
  },
  {
    title: "Flamenco",
    slots: [{ day: 1, start: 1200, end: 1260 }],
    schedule: "Tue · 8–9 PM",
    category: "World",
    image: `${showImgBase}/flamenco.webp`,
    description:
      "Duende on the dial — cante, palmas, and guitar from Andalusia's golden archive to flamenco's modern frontier."
  },
  {
    title: "Gypsy Soul",
    slots: [{ day: 2, start: 1260, end: 1320 }],
    schedule: "Wed · 9–10 PM",
    category: "World",
    image: `${showImgBase}/gypsy-soul-copy.webp`,
    description:
      "Music of the road — Balkan brass, Romani strings, and wandering melodies collected from campfires and cabarets across continents."
  },
  {
    title: "Heart Offering",
    slots: [{ day: 6, start: 420, end: 480 }],
    schedule: "Sun · 7–8 AM",
    category: "Devotional",
    image: `${showImgBase}/heart-offering-copy.webp`,
    description:
      "A devotional session offered from the heart — mantra, prayer-song, and sacred sound for slowing the pulse and opening the chest."
  },
  {
    title: "Bole",
    slots: [{ day: 5, start: 840, end: 960 }],
    schedule: "Sat · 2–4 PM",
    category: "World",
    image: `${showImgBase}/bole.webp`,
    description:
      "Rhythms and voices of the wider world — a travelling selection that moves between continents, dialects, and drum patterns."
  },
  {
    title: "Indian",
    slots: [{ day: 4, start: 900, end: 1020 }],
    schedule: "Fri · 3–5 PM",
    category: "World",
    image: `${showImgBase}/indian.webp`,
    description:
      "The subcontinent in sound — classical ragas, Bollywood gold, and contemporary Indian artists bridging tradition and the present."
  },
  {
    title: "Prakash",
    slots: [{ day: 0, start: 360, end: 420 }, { day: 1, start: 360, end: 420 }, { day: 2, start: 360, end: 420 }, { day: 3, start: 360, end: 420 }, { day: 4, start: 360, end: 420 }],
    schedule: "Mon–Fri · 6–7 AM",
    category: "Devotional",
    image: `${showImgBase}/prakash.webp`,
    description:
      "Prakash means light — bhajans, kirtan, and luminous devotional music for the quiet hours of practice and reflection."
  },
  {
    title: "Documentaries",
    slots: [{ day: 6, start: 1020, end: 1140 }],
    schedule: "Sun · 5–7 PM",
    category: "Long form",
    image: `${showImgBase}/documentaries-recovered.webp`,
    description:
      "Long-form listening — documentary audio, field recordings, and investigations from the station's research desk, told at the speed of thought."
  },
  {
    title: "Late Night with Javi",
    slots: [{ day: 1, start: 0, end: 120 }, { day: 3, start: 0, end: 120 }],
    schedule: "Tue & Thu · 12–2 AM",
    category: "Late",
    image: `${showImgBase}/late-night-with-javi.webp`,
    artists: "Javi",
    description:
      "Javi holds the frequency after midnight — slow conversations, unexpected records, and the particular honesty that only arrives late."
  },
  {
    title: "Late Show",
    slots: [{ day: 0, start: 1380, end: 1440 }, { day: 1, start: 1380, end: 1440 }, { day: 2, start: 1380, end: 1440 }, { day: 3, start: 1380, end: 1440 }],
    schedule: "Mon–Thu · 11 PM–12 AM",
    category: "Late",
    image: `${showImgBase}/lateshow.webp`,
    description:
      "The station's night signature — downtempo selections and low-lit moods for the hours when Tulum goes quiet and the signal gets warmer."
  },
  {
    title: "Erotic Lounge",
    slots: [{ day: 5, start: 0, end: 120 }],
    schedule: "Sat · 12–2 AM",
    category: "Lounge",
    image: `${showImgBase}/eroticlounge.webp`,
    description:
      "Velvet-hour listening — sultry lounge, slow grooves, and whispered vocals. Music for candlelight and closed curtains."
  },
  {
    title: "Organic Monster",
    slots: [{ day: 5, start: 1200, end: 1320 }],
    schedule: "Sat · 8–10 PM",
    category: "Electronic",
    image: `${showImgBase}/organic-monster-copy.webp`,
    artists: "Yan Roads & The Organic Monster Project",
    date: "2017",
    description:
      "Yan Roads and The Organic Monster Project — live electronic sessions where machines breathe and organic instruments plug in."
  },
  {
    title: "Whitney Fierce",
    slots: [{ day: 4, start: 1260, end: 1380 }],
    featured: true,
    schedule: "Fri · 9–11 PM",
    category: "Resident",
    image: `${showImgBase}/whitney-fierce_orig.webp`,
    artists: "Whitney Fierce",
    date: "2017",
    description:
      "Resident selector Whitney Fierce — a transmission of taste spanning house, disco, and everything her crates have gathered between LA and Tulum."
  },
  {
    title: "Paris",
    slots: [{ day: 6, start: 960, end: 1080 }],
    schedule: "Sun · 4–6 PM",
    category: "Geographic",
    image: `${showImgBase}/paris-recovered.webp`,
    date: "2018",
    description:
      "A city as a frequency — chanson, French touch, and Parisian selections broadcast from the jungle with a love letter's intent."
  },
  {
    title: "All As One",
    slots: [{ day: 5, start: 720, end: 840 }],
    schedule: "Sat · 12–2 PM",
    category: "Compilation",
    image: `${showImgBase}/all-as-one-show-radio.webp`,
    description:
      "The station's collective spirit in one stream — compiled sessions and shared selections where every resident's thread weaves into a single fabric."
  },
  {
    title: "Controlla",
    slots: [{ day: 3, start: 1380, end: 1440 }],
    schedule: "Thu · 11 PM–12 AM",
    category: "Electronic",
    image: `${showImgBase}/controlla-copy.webp`,
    description:
      "Rhythm in command — bass-forward electronic sets that take control of the room and refuse to give it back."
  },
  {
    title: "Lookback",
    slots: [{ day: 2, start: 1140, end: 1260 }],
    schedule: "Wed · 7–9 PM",
    category: "Archive",
    image: `${showImgBase}/lookback.webp`,
    description:
      "Artist retrospectives from the archive — full evenings inside a single catalogue, from a lookback on Dylan to the voices that shaped the century."
  },
  {
    title: "Awake",
    slots: [{ day: 1, start: 960, end: 1080 }, { day: 4, start: 960, end: 1080 }],
    featured: true,
    schedule: "Tue & Fri · 4–6 PM",
    category: "Talk",
    image: `${showImgBase}/awake.webp`,
    description:
      "Conversations on the awakened life — philosophy, consciousness, and the contemporary human condition, in dialogue with artists and thinkers."
  },
  {
    title: "Spirit",
    slots: [{ day: 6, start: 360, end: 420 }],
    schedule: "Sun · 6–7 AM",
    category: "Devotional",
    image: `${showImgBase}/spirit_orig.webp`,
    description:
      "Sound as ceremony — sacred music across traditions, chosen for the moments when listening becomes something closer to prayer."
  },
  {
    title: "A Tribe Called Sweat",
    slots: [{ day: 5, start: 1380, end: 1500 }],
    schedule: "Sat · 11 PM–1 AM",
    category: "Electronic",
    image: `${showImgBase}/tribecalledsweat.webp`,
    artists: "DJ DeathRave",
    description:
      "DJ DeathRave leads the tribe — raw, sweat-soaked electronic sets built for bodies in motion and speakers pushed to their edge."
  },
  {
    title: "Cheap Thrills",
    slots: [{ day: 3, start: 1320, end: 1380 }],
    schedule: "Thu · 10–11 PM",
    category: "Disco",
    image: `${showImgBase}/cheapthrills.webp`,
    description:
      "Neon-lit pleasures that cost nothing — disco heat, guilty-pleasure grooves, and the kind of fun that doesn't ask permission."
  },
  {
    title: "Disco Inferno",
    slots: [{ day: 4, start: 1200, end: 1260 }],
    schedule: "Fri · 8–9 PM",
    category: "Disco",
    image: `${showImgBase}/discoinferno.webp`,
    description:
      "The mirror ball at full spin — classic disco, boogie, and four-on-the-floor fire from the golden era to its modern revival."
  },
  {
    title: "EWM — Crate-Full of Records",
    slots: [{ day: 6, start: 840, end: 960 }],
    featured: true,
    schedule: "Sun · 2–4 PM",
    category: "Vinyl",
    image: `${showImgBase}/ewm.webp`,
    description:
      "The vinyl experience series — a crate-full of records played the analog way, needle down, sleeve notes read aloud, surface noise included."
  },
  {
    title: "House Music",
    slots: [{ day: 2, start: 1320, end: 1440 }],
    schedule: "Wed · 10 PM–12 AM",
    category: "House",
    image: `${showImgBase}/housemusic.webp`,
    description:
      "House music all night long — the four-four heartbeat of the station, from Chicago foundations to the melodic deep end."
  },
  {
    title: "Pop Shop",
    slots: [{ day: 0, start: 960, end: 1020 }],
    schedule: "Mon · 4–5 PM",
    category: "Pop",
    image: `${showImgBase}/popshop.webp`,
    description:
      "Sugar for the signal — bright pop selections, candy-coated classics, and the hooks you'll be humming for the rest of the week."
  },
  {
    title: "The Grand Maharishi",
    slots: [{ day: 6, start: 1260, end: 1320 }],
    schedule: "Sun · 9–10 PM",
    category: "Devotional",
    image: `${showImgBase}/thegrandmaharishi.webp`,
    description:
      "An enigmatic guide through mystic sound — eastern drones, meditative journeys, and transmissions from somewhere behind the veil."
  }
];
