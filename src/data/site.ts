export type NavItem = {
  href: string;
  label: string;
};

export const site = {
  name: "Radio Tulum",
  title: "Independent community radio and production house.",
  location: "Tulum, Quintana Roo, Mexico.",
  description:
    "Independent community radio and production house. A curated cultural signal built around broadcasts, productions, spaces, and collaborations.",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/spaces", label: "Hotel" },
    { href: "/beach", label: "Beach" },
    { href: "/radio-shows", label: "Radio Shows" },
    { href: "/store", label: "Shop" },
    { href: "/production", label: "Production" },
    { href: "/sponsor", label: "Sponsor" },
    { href: "/engage", label: "Engage" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" }
  ] satisfies NavItem[],
  socials: {
    facebook: "https://www.facebook.com/radiotulum1/",
    youtube: "https://www.youtube.com/channel/UCoL3O4pMrLiDjHUUvG-tUWw"
  }
};

export const homeSchedule = [
  ["Monday", "Sunrise Sessions", "with Mariana de la Selva", "07:00 - 09:00"],
  ["Tuesday", "Cenote Frequencies", "with The Multiverse Crew", "14:00 - 16:00"],
  ["Wednesday", "Field Notes", "documentary radio", "19:00 - 20:30"],
  ["Thursday", "Selva Selecta", "guest selectors weekly", "21:00 - 23:00"],
  ["Friday", "Beach Broadcast", "live from Boca Paila", "17:00 - 21:00"],
  ["Saturday", "The Long Form", "interviews and ideas", "11:00 - 13:00"],
  ["Sunday", "Quietude", "ambient and spoken word", "08:00 - 12:00"],
  ["Daily", "The Unsigned Hour", "independent artist showcase", "22:00 - 23:00"]
] as const;

export const fullSchedule = [
  ["Monday", "Sunrise Sessions", "with Mariana de la Selva", "07:00 - 09:00"],
  ["Monday", "Mexico Profundo", "deep cuts from across Mexico", "20:00 - 22:00"],
  ["Tuesday", "Cenote Frequencies", "with The Multiverse Crew", "14:00 - 16:00"],
  ["Tuesday", "The Reading Room", "spoken word and literature", "19:00 - 20:00"],
  ["Wednesday", "Field Notes", "documentary radio", "19:00 - 20:30"],
  ["Wednesday", "Tropicalia Tonight", "Brazilian futures", "22:00 - 00:00"],
  ["Thursday", "Selva Selecta", "guest selectors weekly", "21:00 - 23:00"],
  ["Friday", "Beach Broadcast", "live from Boca Paila", "17:00 - 21:00"],
  ["Friday", "Late Pass", "a long, slow disco", "23:00 - 02:00"],
  ["Saturday", "The Long Form", "interviews and ideas", "11:00 - 13:00"],
  ["Saturday", "Vinyl Hour", "all 7-inch, no laptops", "18:00 - 20:00"],
  ["Sunday", "Quietude", "ambient and spoken word", "08:00 - 12:00"],
  ["Sunday", "Sunday Service", "soul, gospel, hymns", "17:00 - 19:00"],
  ["Daily", "The Unsigned Hour", "independent artist showcase", "22:00 - 23:00"]
] as const;

export const venueHighlights = [
  {
    title: "Live broadcasts",
    body: "Sunset and full-moon sessions broadcast directly from the shoreline."
  },
  {
    title: "Photo and film",
    body: "Beachfront access for shoots with natural light, palms, dunes, and water."
  },
  {
    title: "Brand activations",
    body: "Curated programming, technical production, and on-site coordination."
  },
  {
    title: "Private gatherings",
    body: "Dinners, ceremonies, and listening sessions for up to 80 guests."
  }
];

export const productionServices = [
  ["Event consulting", "Concept, programming, talent, and logistics for festivals, brand activations, and private gatherings."],
  ["Visual design", "Identity, motion, signage, and environmental design built around the room or screen it lives in."],
  ["Film and video", "Documentary, short-form, music video, and brand films from script through colour."],
  ["Photography", "Editorial, campaign, and event coverage in studio or on location."],
  ["VR and immersive", "360 capture, volumetric storytelling, and installation experiences."],
  ["Drone and aerial", "Licensed pilots and cinema-grade aerial cinematography across the Yucatan Peninsula."],
  ["Location scouting", "From cenotes and jungle clearings to rooftops and ruins, the team knows the territory."],
  ["Production coordination", "Crew, permits, fixers, transport, and on-set logistics anywhere in Mexico."]
] as const;

export const engageFormats = [
  ["Residencies", "One to four weeks in Tulum with studio, broadcast, and venue access."],
  ["Live broadcasts", "Air a one-off show or a recurring series on the live stream."],
  ["Screenings", "Films, video art, and documentary works in the 500-square-metre space."],
  ["Workshops", "Sound, image, writing, ritual, from half-day to multi-week formats."],
  ["Exhibitions", "Indoor, outdoor, and hybrid presentations, especially site-specific work."],
  ["Listening sessions", "Vinyl, tape, AV, and ambient formats curated for the room and the hour."]
] as const;

export const sponsorTiers = [
  {
    title: "Friend",
    amount: "$10",
    period: "/ month",
    body: "Keep the signal alive. Your name joins the supporter wall.",
    perks: ["Monthly newsletter", "Early access to events", "Supporter wall mention"]
  },
  {
    title: "Resident",
    amount: "$50",
    period: "/ month",
    body: "Sustain a show and drop in for live recordings whenever you are in town.",
    featured: true,
    perks: ["Everything in Friend", "Studio drop-in privileges", "Limited edition tote bag", "Read-out thanks on a show"]
  },
  {
    title: "Patron",
    amount: "$250",
    period: "/ month",
    body: "Underwrite a season and co-curate one event a year with the team.",
    perks: ["Everything in Resident", "Annual co-curated event", "Producer credit on a series", "Direct line to the team"]
  }
];

export const reviews = [
  ["03 May 2026", "Live · Tulum Centre", "A Long Night with the Selva Selecta", "Eight hours of vinyl, a single candle, a borrowed projector, and a hundred people who had not met that morning. The room moved without instruction."],
  ["22 Apr 2026", "Festival · Sian Ka'an", "Echoes from the Biosphere", "Field recording residency in the Sian Ka'an reserve closed with a five-track piece broadcast live from a generator-powered tent at dusk."],
  ["14 Mar 2026", "Talk · Spaces", "A conversation with three documentary makers", "Three filmmakers in residence shared rough cuts and rougher questions. An evening that ended on the roof, with the cuts still unresolved."],
  ["27 Feb 2026", "Listening session · Beach", "Sunset Listening · Boca Paila", "A two-hour ambient set under a thin moon. The beach was rarely this still."]
] as const;

export const products = [
  {
    badge: "Eco",
    title: "Radio Tulum Eco Tote Bag",
    price: "$22.00 USD",
    body: "100 percent certified organic cotton. 16 by 14.5 by 5 inches. Dual 1-inch straps, 24.5-inch length. 30-pound weight limit.",
    cta: "Currently sold out",
    disabled: true
  },
  {
    badge: "New",
    accent: true,
    title: "\"Multiverse\" Heavyweight Tee",
    price: "$38.00 USD",
    body: "Garment-dyed sand cotton, screen-printed in Mexico City. Boxy fit. Sizes S to XXL.",
    cta: "Catalogue only for now"
  },
  {
    title: "RTLM Trucker Cap",
    price: "$28.00 USD",
    body: "Olive green crown, sand mesh, embroidered logo. One size, snapback adjustable.",
    cta: "Catalogue only for now"
  },
  {
    badge: "Limited",
    title: "Selva Selecta Vol. 1 — Vinyl",
    price: "$32.00 USD",
    body: "12-inch compilation curated from a year of Selva Selecta. Limited press of 300.",
    cta: "Catalogue only for now"
  },
  {
    title: "\"Enter the Multiverse\" Print",
    price: "$45.00 USD",
    body: "A2 risograph. Two-colour, sand and terracotta. Numbered edition of 100.",
    cta: "Catalogue only for now"
  },
  {
    badge: "Bundle",
    accent: true,
    title: "Listener Bundle",
    price: "$78.00 USD",
    body: "Tote plus tee plus a year of digital extras for sponsors. Save $10 versus buying separately.",
    cta: "Catalogue only for now"
  }
] as const;
