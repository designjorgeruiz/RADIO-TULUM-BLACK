export type NavItem = {
  href: string;
  label: string;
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
    "Welcome to Radio Tulum — an independent voice broadcasting from Tulum with live radio, cultural programming, production support, and spaces for collaborations.",
  tagline: "An Independent Voice",
  location: "Tulum, Quintana Roo, Mexico.",
  contactEmail: "radiotulum1@gmail.com",
  sponsorUrl: "https://paypal.me/radiotulum",
  playerUrl: "https://embed.radio.co/player/0db17f8.html",
  hotelUrl: "https://www.radiotulumhotel.com/",
  apps: {
    android: "https://play.google.com/store/apps/details?id=com.radioco.hc9b1afd",
    ios: "https://apps.apple.com/mx/app/radio-tulum/id1142229505"
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/radio-shows", label: "Radio Shows" },
    { href: "/production", label: "Production" },
    { href: "/spaces", label: "Spaces" },
    { href: "/sponsor", label: "Sponsor" },
    { href: "/store", label: "Store" },
    { href: "/contact", label: "Contact" }
  ] satisfies NavItem[],
  socials: {
    facebook: "https://www.facebook.com/radiotulum1/",
    youtube: "https://www.youtube.com/channel/UCoL3O4pMrLiDjHUUvG-tUWw"
  }
};

export const homeHighlights: InfoCard[] = [
  {
    title: "Live radio",
    body: "Tune in live through the Radio.co player while the next phase of the platform is prepared.",
    href: "/radio-shows",
    cta: "Listen now"
  },
  {
    title: "Production",
    body: "Radio, film, events, and creative support for projects that need a sharp cultural point of view.",
    href: "/production",
    cta: "See production"
  },
  {
    title: "Spaces",
    body: "A Tulum-based platform connected to broadcasts, gatherings, collaborations, and hospitality.",
    href: "/spaces",
    cta: "Explore spaces"
  }
];

export const broadcastFormats: InfoCard[] = [
  {
    title: "Tune in live",
    body: "The live stream remains the clearest way to hear what Radio Tulum is broadcasting right now."
  },
  {
    title: "Music and curation",
    body: "Selections, guest sets, and genre-spanning programming shaped around independent listening."
  },
  {
    title: "Conversations and culture",
    body: "Interviews, spoken-word segments, and cultural programming connected to the wider Radio Tulum community."
  }
];

export const productionServices: InfoCard[] = [
  {
    title: "Creative direction",
    body: "Concept development, curation, and project framing for branded or independent work."
  },
  {
    title: "Radio and audio",
    body: "Broadcast support, recording, live sessions, and audio-led formats."
  },
  {
    title: "Film and visual content",
    body: "Documentary, editorial, and event-oriented visual production."
  },
  {
    title: "Events and collaborations",
    body: "On-site production support for cultural events, partnerships, screenings, and special programming."
  }
];

export const spaceHighlights: InfoCard[] = [
  {
    title: "Town base",
    body: "Radio Tulum operates from Tulum with room for meetings, recordings, and small-format cultural activity."
  },
  {
    title: "Beach collaborations",
    body: "Beachside broadcasts and activations can be coordinated through the Radio Tulum team when available."
  },
  {
    title: "Hospitality",
    body: "The hotel side of the project is referenced separately so guests can find the most current accommodation details."
  }
];

export const engageOptions: InfoCard[] = [
  {
    title: "Broadcast ideas",
    body: "Shows, guest mixes, interviews, and other live or recorded concepts."
  },
  {
    title: "Events and screenings",
    body: "Cultural programming that fits the independent spirit of the station."
  },
  {
    title: "Partnerships",
    body: "Production support, brand collaborations, and community-aligned projects."
  }
];

export const storeNotes: InfoCard[] = [
  {
    title: "Merch drops",
    body: "Radio Tulum merchandise may return in limited releases. There is no live checkout on this version of the site."
  },
  {
    title: "Editions and releases",
    body: "Future physical or digital releases can be announced here once details are confirmed."
  },
  {
    title: "Support the station",
    body: "For now, the clearest support path is direct sponsorship via PayPal."
  }
];
