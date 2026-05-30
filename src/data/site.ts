export type NavItem = {
  href: string;
  label: string;
  external?: boolean;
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
    { href: "/about", label: "About" },
    { href: "/hotel", label: "Hotel" },
    { href: "/library", label: "Library" },
    { href: "/radio-shows", label: "Radio Shows" },
    { href: "/store", label: "Shop" },
    { href: "/production", label: "Production" },
    { href: "/sponsor", label: "Sponsor" },
    { href: "/engage", label: "Engage" },
    { href: "/archive", label: "Archive" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" }
  ] satisfies NavItem[],
  socials: {
    facebook: "https://www.facebook.com/radiotulum1/",
    instagram: "https://www.instagram.com/radiotulum/",
    youtube: "https://www.youtube.com/channel/UCoL3O4pMrLiDjHUUvG-tUWw"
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
    href: "/production",
    cta: "See capabilities"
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

export type RadioShow = {
  title: string;
  category: string;
  image: string;
};

// Source-site image base — these images come bundled in /public/assets/source-site
const showImgBase = "/assets/source-site/uploads/8/1/1/6/81161752";

export const radioShows: RadioShow[] = [
  { title: "House Secrets",        category: "House",          image: `${showImgBase}/house-secrets.jpg` },
  { title: "Bossa Nova",           category: "World",          image: `${showImgBase}/bossanova.jpg` },
  { title: "Jazz It Up",           category: "Jazz",           image: `${showImgBase}/jazzitup.jpg` },
  { title: "Electroplasm",         category: "Electronic",     image: `${showImgBase}/electroplasm.jpg` },
  { title: "Chaos & Destruction",  category: "Experimental",   image: `${showImgBase}/chaos-destruction.jpg` },
  { title: "Fire",                 category: "Elements",       image: `${showImgBase}/fire.jpg` },
  { title: "Earth",                category: "Elements",       image: `${showImgBase}/earth.jpg` },
  { title: "Air",                  category: "Elements",       image: `${showImgBase}/air.jpg` },
  { title: "Orchestra",            category: "Classical",      image: `${showImgBase}/orchestra.jpg` },
  { title: "Community Hour",       category: "Community",      image: `${showImgBase}/communityhour.jpg` },
  { title: "Flamenco",             category: "World",          image: `${showImgBase}/flamenco.jpg` },
  { title: "Gypsy Soul",           category: "World",          image: `${showImgBase}/gypsy-soul-copy.jpg` },
  { title: "Heart Offering",       category: "Devotional",     image: `${showImgBase}/heart-offering-copy.jpg` },
  { title: "Bole",                 category: "World",          image: `${showImgBase}/bole.jpg` },
  { title: "Indian",               category: "World",          image: `${showImgBase}/indian.jpg` },
  { title: "Prakash",              category: "Devotional",     image: `${showImgBase}/prakash.jpg` },
  { title: "Documentaries",        category: "Long form",      image: `${showImgBase}/documentaries-recovered.jpg` },
  { title: "Late Night with Javi", category: "Late",           image: `${showImgBase}/late-night-with-javi.jpg` },
  { title: "Late Show",            category: "Late",           image: `${showImgBase}/lateshow.jpg` },
  { title: "Erotic Lounge",        category: "Lounge",         image: `${showImgBase}/eroticlounge.jpg` },
  { title: "Organic Monster",      category: "Electronic",     image: `${showImgBase}/organic-monster-copy.jpg` },
  { title: "Whitney Fierce",       category: "Resident",       image: `${showImgBase}/whitney-fierce_orig.jpg` },
  { title: "Paris",                category: "Geographic",     image: `${showImgBase}/paris-recovered.jpg` },
  { title: "All As One",           category: "Compilation",    image: `${showImgBase}/all-as-one-show-radio.jpg` },
  { title: "Controlla",            category: "Electronic",     image: `${showImgBase}/controlla-copy.jpg` },
  { title: "Lookback",             category: "Archive",        image: `${showImgBase}/lookback.jpg` },
  { title: "Awake",                category: "Talk",           image: `${showImgBase}/awake.jpg` },
  { title: "Spirit",               category: "Devotional",     image: `${showImgBase}/spirit_orig.jpg` }
];
