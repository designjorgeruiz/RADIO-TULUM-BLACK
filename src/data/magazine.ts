import { assetPath } from "../utils/paths";

// ─────────────────────────────────────────────────────────────
// Radio Tulum — MAGAZINE
// Editorial data. Every article lives here; the pages render
// whatever this file contains. To publish a new story, add an
// Article object to `articles` and drop its media in
// /public/assets/magazine/<slug>/
// ─────────────────────────────────────────────────────────────

export type Bi = { en: string; es: string };

export type Block =
  | { type: "text"; en: string; es: string }
  | { type: "quote"; en: string; es: string; credit?: string }
  | { type: "image"; src: string; caption?: Bi; wide?: boolean }
  | { type: "gallery"; images: { src: string; alt?: string }[]; caption?: Bi }
  | { type: "video"; src: string; poster?: string; caption?: Bi }
  | { type: "youtube"; id: string; caption?: Bi };

export type SectionKey = "season" | "events" | "archive" | "design" | "food";

export type Article = {
  slug: string;
  number: string; // editorial index, e.g. "01"
  section: SectionKey;
  category: Bi;
  title: Bi;
  dek: Bi; // standfirst under the title
  date: string; // display date, e.g. "Summer 2017"
  hero: string;
  heroPosition?: string; // css background-position override
  featured?: boolean;
  blocks: Block[];
};

export const sections: { key: SectionKey; label: Bi }[] = [
  { key: "season", label: { en: "The Season", es: "La temporada" } },
  { key: "events", label: { en: "Events", es: "Eventos" } },
  { key: "archive", label: { en: "From the Archive", es: "Del archivo" } },
  { key: "design", label: { en: "Design", es: "Diseño" } },
  { key: "food", label: { en: "Food", es: "Cocina" } },
];

// ── Bohème 2017 gallery ──────────────────────────────────────
const BOHEME = assetPath("/assets/archive/boheme-2017");
const bohemeJpgs = [
  "01","02","03","04","05","06","07","08","09","10",
  "11","12","13","14","15","16","17","18","19","20",
  "21","22","23","25","26","27","28","29","30","31",
  "32","33","34","35","37","38","39","41","42","43",
  "44","45","47","48","49","50","51",
].map((n) => ({ src: `${BOHEME}/boheme-${n}.webp` }));

const bohemeMotion = ["52", "53", "54", "55", "57", "59", "61"].map((n) => ({
  src: `${BOHEME}/boheme-${n}.webp`,
}));

const bohemeLate = ["56", "58", "60", "62", "64", "65", "66", "68", "69"].map(
  (n) => ({ src: `${BOHEME}/boheme-${n}.webp` })
);

// ── Show artwork ─────────────────────────────────────────────
const ART = assetPath("/assets/source-site/uploads/8/1/1/6/81161752");
const art = (name: string) => `${ART}/${name}.webp`;

// ── Google Drive-hosted media (link-shared, served via CDN) ──
const g = (id: string, w = 1600) =>
  `https://lh3.googleusercontent.com/d/${id}=w${w}`;

export const articles: Article[] = [
  {
    slug: "summer-2026",
    number: "01",
    section: "season",
    category: { en: "The Season", es: "La temporada" },
    title: { en: "Summer on the Frequency", es: "Verano en la frecuencia" },
    dek: {
      en: "Cinema nights, live shows and a crate full of records — the flyers announcing what's happening right now at Radio Tulum, July 2026.",
      es: "Noches de cine, shows en vivo y una caja llena de discos — los flyers que anuncian lo que está pasando ahora mismo en Radio Tulum, julio 2026.",
    },
    date: "July 2026",
    hero: g("1yxKaLq6vXhpYqijtMLP5Ne6sxVRlDRIa"),
    featured: true,
    blocks: [
      {
        type: "text",
        en: "A decade after Bohème, the station still announces itself the old way: with a flyer. This is the current season — the schedule for the week of July 10th to 14th, the cinema series, and the live radio salons at the Rabbit Hole.",
        es: "Una década después de Bohème, la estación se sigue anunciando a la antigua: con un flyer. Esta es la temporada actual — la programación de la semana del 10 al 14 de julio, el ciclo de cine y los salones de radio en vivo en el Rabbit Hole.",
      },
      {
        type: "gallery",
        images: [
          { src: g("1yxKaLq6vXhpYqijtMLP5Ne6sxVRlDRIa"), alt: "Radio Tulum Events — Stories" },
          { src: g("1dwZ1R8tMEdoJmkoc_CWBHUeGOM0BLYFt"), alt: "Event schedule — Radio Tulum" },
          { src: g("17L9mqx0538CSeR1QS1_Mu9l6zI_CYjNh"), alt: "A Crate Full of Records — live radio show" },
          { src: g("1WG2yMY4g0pedvXf68cXjyhWM7dzGaObA"), alt: "Radio Tulum Salón" },
          { src: g("1WpOXQDhXpJTbv8gblbb3M-GzDBmwbxEZ"), alt: "Radio Tulum Salón" },
          { src: g("1tXlkusrn4jPsc3VCgmUWJGDzwSg3HG3_"), alt: "Radio Tulum Salón" },
        ],
        caption: {
          en: "The week of July 10th–14th, 2026.",
          es: "La semana del 10 al 14 de julio, 2026.",
        },
      },
    ],
  },
  {
    slug: "cinema-nights",
    number: "02",
    section: "events",
    category: { en: "Cinema", es: "Cine" },
    title: { en: "Cinema Nights", es: "Noches de cine" },
    dek: {
      en: "Every screening announced like a première. The cinema series at Radio Tulum, poster by poster, in the station's unmistakable red.",
      es: "Cada proyección anunciada como un estreno. El ciclo de cine de Radio Tulum, cartel por cartel, en el rojo inconfundible de la estación.",
    },
    date: "June — July 2026",
    hero: g("1fAqqu01_Y1-RUYvn0LH2mWYvvjS21nw7"),
    heroPosition: "center 25%",
    blocks: [
      {
        type: "text",
        en: "Radio is cinema for the ears — so it was only a matter of time before the station turned the projector on. The cinema portraits document a season of screenings at the station's space, designed in-house like everything else on the frequency.",
        es: "La radio es cine para los oídos — así que era cuestión de tiempo antes de que la estación encendiera el proyector. Los carteles de cine documentan una temporada de proyecciones en el espacio de la estación, diseñados en casa como todo en la frecuencia.",
      },
      {
        type: "gallery",
        images: [
          { src: g("1fAqqu01_Y1-RUYvn0LH2mWYvvjS21nw7"), alt: "Radio Tulum Cinema" },
          { src: g("1yMC8q05JiH5hdYLwv4B6Jr59GBS2mWzy"), alt: "Radio Tulum Cinema" },
          { src: g("1xk70W2nIybQRpWD-bOFsBLInbLKwKQ0U"), alt: "Radio Tulum Cinema" },
          { src: g("1iWRMg2vQF3VN8sbTpjZElm2qCgIvnjm1"), alt: "Radio Tulum Cinema" },
          { src: g("1WAqr-3sy7HNyA43Yl-isjrSqtiQy2mwl"), alt: "Radio Tulum Cinema" },
          { src: g("1kBjhoqHQBC6cbyLJ5pNJ-ircTZRoRJGk"), alt: "Radio Tulum Cinema" },
        ],
        caption: {
          en: "The cinema series, June–July 2026.",
          es: "El ciclo de cine, junio–julio 2026.",
        },
      },
    ],
  },
  {
    slug: "july-2024",
    number: "03",
    section: "events",
    category: { en: "Season Recap", es: "Recuento de temporada" },
    title: { en: "One Week in July, 2024", es: "Una semana de julio, 2024" },
    dek: {
      en: "Events, stories and screenings — the announcements for the week of July 16th–21st, 2024, straight from the station's design desk.",
      es: "Eventos, historias y proyecciones — los anuncios de la semana del 16 al 21 de julio de 2024, directo de la mesa de diseño de la estación.",
    },
    date: "July 2024",
    hero: g("1Cn9XwILvrpJTlq5RXbRc_dE0Urcre_sG"),
    blocks: [
      {
        type: "text",
        en: "Two summers before the current season, the frequency was already running at full programme: a week of events announced story by story, flyer by flyer.",
        es: "Dos veranos antes de la temporada actual, la frecuencia ya corría a programa completo: una semana de eventos anunciada historia por historia, flyer por flyer.",
      },
      {
        type: "gallery",
        images: [
          { src: g("1Cn9XwILvrpJTlq5RXbRc_dE0Urcre_sG"), alt: "Radio Tulum Events — Stories, July 2024" },
          { src: g("1nwXUHyMs45FXaSttWPufU3EXTDVQiI7k"), alt: "Radio Tulum Events — Stories, July 2024" },
          { src: g("1LX002F0BF4JHYXGai2fcwq39jcInVaxp"), alt: "Radio Tulum Cinema Portrait" },
          { src: g("14qDnVL_s5qyPNYtzqYnS2aSQMYlF8_H0"), alt: "Radio Tulum flyer" },
          { src: g("1ZOBXOk2uPOwVBeFdN8_0LETjcZ7lk1Fd"), alt: "Radio Tulum flyer" },
          { src: g("1hUOMKqsDhCoCwp1sElZehg78FZ0KeHAa"), alt: "Radio Tulum flyer" },
          { src: g("1KCwAd5EVorSBW35t_7CDaZTZ2H3bh-aS"), alt: "Radio Tulum flyer" },
          { src: g("1uw5st0Y3ennhxCkB07gzZImaRJT5FRjl"), alt: "Radio Tulum flyer" },
        ],
        caption: {
          en: "The week of July 16th–21st, 2024.",
          es: "La semana del 16 al 21 de julio, 2024.",
        },
      },
    ],
  },
  {
    slug: "poetry-slam",
    number: "04",
    section: "events",
    category: { en: "Radio Tulum Salón", es: "Radio Tulum Salón" },
    title: { en: "Dinner & Poetry Slam", es: "Dinner & Poetry Slam" },
    dek: {
      en: "The first national poetry slam in Mexico, announced from a tea house in Tulum — dinner first, poets after, everything on air.",
      es: "El primer slam nacional de poesía en México, anunciado desde una casa de té en Tulum — primero la cena, después los poetas, todo al aire.",
    },
    date: "December 2024",
    hero: g("12RmAiJBIMi7FxzJG_qWoLxqoyLwmTioI"),
    heroPosition: "center 20%",
    blocks: [
      {
        type: "text",
        en: "The Salón series brought the station back to its first love: the room. An evening begins with dinner from the Rabbit Hole kitchen and ends with something broadcast — in this case, the qualifying night for the first national poetry slam in Mexico.",
        es: "La serie Salón devolvió a la estación a su primer amor: la sala. La noche empieza con una cena de la cocina del Rabbit Hole y termina con algo transmitido — en este caso, la noche clasificatoria del primer slam nacional de poesía en México.",
      },
      {
        type: "quote",
        en: "Be selected to be a part of the first national poetry slam in Mexico.",
        es: "Sé seleccionado para formar parte del primer slam nacional de poesía en México.",
        credit: "Radio Tulum Salón",
      },
      {
        type: "gallery",
        images: [
          { src: g("12RmAiJBIMi7FxzJG_qWoLxqoyLwmTioI"), alt: "Dinner & Poetry Slam — Radio Tulum Salón" },
          { src: g("1oSv7NV287b1ETo8fk3oXMlrUU6FnJlh5"), alt: "Poetry Slam — Radio Tulum Salón" },
          { src: g("1IxweHFcu2QX7PPZU2QzoB5coDbcUo2iE"), alt: "Poetry Slam — Radio Tulum Salón" },
          { src: g("1osV9rQBaODJH0-TEQ6UDPcMmWbM5BFb_"), alt: "Poetry Slam — Radio Tulum Salón" },
          { src: g("1oiDbUMKQGxUcY2yiovt1wP1eW7XYeNeT"), alt: "Poetry Slam — Radio Tulum Salón" },
        ],
        caption: {
          en: "The Zamá Poetry Slam at the Rabbit Hole Tea House.",
          es: "El Zamá Poetry Slam en el Rabbit Hole Tea House.",
        },
      },
    ],
  },
  {
    slug: "bee-tulum-fashion",
    number: "05",
    section: "events",
    category: { en: "Radio Tulum Salón", es: "Radio Tulum Salón" },
    title: { en: "BEE Tulum, On the Runway", es: "BEE Tulum, en pasarela" },
    dek: {
      en: "A fashion collection presented between a harp and a mannequin's shadow — dinner at five, runway at eight, cocktails throughout.",
      es: "Una colección de moda presentada entre un arpa y la sombra de un maniquí — cena a las cinco, pasarela a las ocho, cócteles toda la noche.",
    },
    date: "December 2024",
    hero: g("1fs-dNPsalvQelkqVJmMjs6wAuJPbwgj3"),
    blocks: [
      {
        type: "text",
        en: "For one Friday in December the station traded records for fabric. The BEE Tulum collection walked through the Rabbit Hole with the kitchen at full steam — Samosa Shack, Mom's Indian Fusion — and the frequency carrying it live.",
        es: "Un viernes de diciembre la estación cambió los discos por la tela. La colección BEE Tulum desfiló por el Rabbit Hole con la cocina a todo vapor — Samosa Shack, Mom's Indian Fusion — y la frecuencia transmitiéndolo en vivo.",
      },
      {
        type: "gallery",
        images: [
          { src: g("1fs-dNPsalvQelkqVJmMjs6wAuJPbwgj3"), alt: "BEE Tulum Fashion Collection — Radio Tulum Salón" },
          { src: g("1_5Csu913Z8CJ74Zn_O4cAetHAWDjQKiN"), alt: "BEE Tulum Fashion Show" },
          { src: g("1xFcVev7DRCy_cJtEOQG9M4OXFisdyaE3"), alt: "BEE Tulum Fashion Show" },
          { src: g("1CLx7lC-MHCyf7ROWH2CuOMW6p-3QDGuk"), alt: "BEE Tulum Fashion Show" },
          { src: g("1Bi-1SBQ4Cz1J_90dmBN-F4coNllqJCjF"), alt: "BEE Tulum Fashion Show" },
        ],
        caption: {
          en: "BEE Tulum fashion presentation, Radio Tulum Salón.",
          es: "Presentación de moda BEE Tulum, Radio Tulum Salón.",
        },
      },
    ],
  },
  {
    slug: "crypto-fest",
    number: "06",
    section: "events",
    category: { en: "Festival", es: "Festival" },
    title: { en: "Crypto Fest", es: "Crypto Fest" },
    dek: {
      en: "When the blockchain came to the jungle, the station gave it a stage and a flyer.",
      es: "Cuando el blockchain llegó a la selva, la estación le dio un escenario y un flyer.",
    },
    date: "2025",
    hero: g("1MmWsKLZEb8-_pwQgpVGVyAjm1m1IMWCO"),
    blocks: [
      {
        type: "text",
        en: "Not every gathering on the frequency is about music. The Crypto Fest brought talks, panels and a different crowd to the station's orbit — documented, as always, through its announcements.",
        es: "No todo encuentro en la frecuencia es sobre música. El Crypto Fest trajo charlas, paneles y un público distinto a la órbita de la estación — documentado, como siempre, a través de sus anuncios.",
      },
      {
        type: "gallery",
        images: [
          { src: g("1MmWsKLZEb8-_pwQgpVGVyAjm1m1IMWCO"), alt: "Crypto Fest — Radio Tulum" },
          { src: g("1Xdnw8_gZ7ZoulgUwd5x3RoddYfOtlq3F"), alt: "Crypto Fest — Radio Tulum" },
          { src: g("1UHySVJXs-M-TEUxaNz8fRYbgj15C-XIx"), alt: "Crypto Fest — Radio Tulum" },
        ],
        caption: {
          en: "The Crypto Fest announcements.",
          es: "Los anuncios del Crypto Fest.",
        },
      },
    ],
  },
  {
    slug: "boheme-2017",
    number: "07",
    section: "archive",
    category: { en: "Photo Essay", es: "Ensayo fotográfico" },
    title: { en: "Bohème", es: "Bohème" },
    dek: {
      en: "One night in 2017, the frequency left the studio and took over the jungle. A visual record of Bohème — the gathering that defined the early spirit of Radio Tulum.",
      es: "Una noche de 2017, la frecuencia salió del estudio y tomó la selva. Un registro visual de Bohème — el encuentro que definió el espíritu temprano de Radio Tulum.",
    },
    date: "2017",
    hero: `${BOHEME}/boheme-01.webp`,
    blocks: [
      {
        type: "text",
        en: "Before the station had walls, it had nights like this. Bohème was less an event than a declaration: that Tulum's independent voice could gather musicians, dancers, artists and neighbours under one canopy of sound, without a sponsor's logo in sight.",
        es: "Antes de que la estación tuviera paredes, tenía noches como esta. Bohème fue menos un evento que una declaración: que la voz independiente de Tulum podía reunir a músicos, bailarines, artistas y vecinos bajo un mismo techo de sonido, sin el logo de un patrocinador a la vista.",
      },
      {
        type: "gallery",
        images: bohemeJpgs,
        caption: {
          en: "Bohème, Tulum, 2017 — from the Radio Tulum archive.",
          es: "Bohème, Tulum, 2017 — del archivo de Radio Tulum.",
        },
      },
      {
        type: "quote",
        en: "The station was never a building. It was whoever showed up when the music started.",
        es: "La estación nunca fue un edificio. Era quien llegaba cuando empezaba la música.",
        credit: "Radio Tulum",
      },
      {
        type: "gallery",
        images: [...bohemeMotion, ...bohemeLate],
        caption: {
          en: "Motion studies and late-night frames from the same evening.",
          es: "Estudios en movimiento y fotogramas de madrugada de la misma noche.",
        },
      },
    ],
  },
  {
    slug: "december-2016",
    number: "08",
    section: "archive",
    category: { en: "Chronicle", es: "Crónica" },
    title: { en: "December 2016: The Month It All Began", es: "Diciembre de 2016: el mes en que todo empezó" },
    dek: {
      en: "Porno for Pyros' guitarist at a pre-opening party, Brooklyn house at Bohème and the best street party of the year — the station's first December, told through its own event notes.",
      es: "El guitarrista de Porno for Pyros en una fiesta de pre-apertura, house de Brooklyn en Bohème y la mejor fiesta callejera del año — el primer diciembre de la estación, contado con sus propias notas de eventos.",
    },
    date: "December 2016",
    hero: `${BOHEME}/boheme-03.webp`,
    blocks: [
      {
        type: "text",
        en: "On December 17th, 2016, at the Chaos & Construction pre-opening party for Bohème — Radio Tulum's home in the heart of the Pueblo — guitarist and songwriter Peter Distefano of Porno for Pyros performed his solo electro act in an intimate set. The crowd wouldn't let him put the guitar down.",
        es: "El 17 de diciembre de 2016, en la fiesta de pre-apertura Chaos & Construction de Bohème — la casa de Radio Tulum en el corazón del pueblo — el guitarrista y compositor Peter Distefano, de Porno for Pyros, presentó su acto electro en solitario en un set íntimo. El público no lo dejó soltar la guitarra.",
      },
      {
        type: "image",
        src: art("chaos-destruction"),
        caption: {
          en: "Chaos & Construction — the pre-opening party artwork.",
          es: "Chaos & Construction — el arte de la fiesta de pre-apertura.",
        },
      },
      {
        type: "text",
        en: "That same night, resident DJ Death Rowe from Brooklyn played his fusion of electro funk, house and nu disco — the sound behind his Friday show 'A Tribe Called Sweat' — and Tulum local Gorka Wool shared his house secrets live. A week earlier, at the Tulum Jazz Festival, the station had been thick in the action, recording and broadcasting the best street party of the year with jazz, blues and the Women's Hour hosted by Skinny K.",
        es: "Esa misma noche, el DJ residente Death Rowe, de Brooklyn, tocó su fusión de electro funk, house y nu disco — el sonido de su show de los viernes 'A Tribe Called Sweat' — y el local Gorka Wool compartió sus secretos del house en vivo. Una semana antes, en el Tulum Jazz Festival, la estación estuvo metida en la acción, grabando y transmitiendo la mejor fiesta callejera del año con jazz, blues y la Women's Hour de Skinny K.",
      },
      {
        type: "gallery",
        images: [
          { src: art("tribecalledsweat"), alt: "A Tribe Called Sweat — Death Rowe" },
          { src: art("house-secrets"), alt: "House Secrets — Gorka Wool" },
          { src: art("jazzitup"), alt: "Jazz It Up" },
          { src: art("electroplasm"), alt: "Electroplasm Saturdays" },
        ],
        caption: {
          en: "Show artwork from the opening season.",
          es: "Arte de los shows de la temporada inaugural.",
        },
      },
      {
        type: "quote",
        en: "From playing with the kings of rock around the world, it's not unexpected that the crowd wouldn't let him put his guitar down.",
        es: "Después de tocar con los reyes del rock alrededor del mundo, no sorprende que el público no lo dejara soltar la guitarra.",
        credit: "Radio Tulum event notes, 2016",
      },
      {
        type: "text",
        en: "The month closed with Techlepatic Sessions 010 broadcast live from Los Angeles, local superstar Nimrod at Nest Ki'bok, and shamanic house from Tamara Montenegro debuting a new track inspired by the tropical vibrations of Tulum.",
        es: "El mes cerró con las Techlepatic Sessions 010 transmitidas en vivo desde Los Ángeles, el superestrella local Nimrod en Nest Ki'bok, y el house chamánico de Tamara Montenegro estrenando un track inspirado en las vibraciones tropicales de Tulum.",
      },
    ],
  },
  {
    slug: "history-of-rock-n-roll",
    number: "09",
    section: "archive",
    category: { en: "Radio Series", es: "Serie de radio" },
    title: { en: "The History of Rock N Roll", es: "La historia del Rock N Roll" },
    dek: {
      en: "Six episodes, live from Batey: from Elvis to the death of disco, the station's 2016 series that retold rock's whole story to a mojito bar in the jungle.",
      es: "Seis episodios, en vivo desde Batey: de Elvis a la muerte del disco, la serie de 2016 con la que la estación recontó toda la historia del rock a un bar de mojitos en la selva.",
    },
    date: "2016",
    hero: art("thehistoryofrock-roll"),
    heroPosition: "center 30%",
    blocks: [
      {
        type: "text",
        en: "At Radio Tulum we believe in the value of aggregating the history of music — and knowing where we came from. The series began before genres existed, when it was all just rock n roll: Elvis, Sam Cooke and a live set by the station's own Mezcalona. Episode by episode it moved through the wild years of Hendrix, the children of the revolution — Bowie, Pink Floyd, the Velvet Underground — the Love Revolution and the invention of the hippie, Motown and Songs in the Key of Life, until rock grew up and tried to kill disco.",
        es: "En Radio Tulum creemos en el valor de reunir la historia de la música — y de saber de dónde venimos. La serie empezó antes de que existieran los géneros, cuando todo era simplemente rock n roll: Elvis, Sam Cooke y un set en vivo de Mezcalona, de la casa. Episodio a episodio recorrió los años salvajes de Hendrix, los hijos de la revolución — Bowie, Pink Floyd, la Velvet Underground — la Revolución del Amor y la invención del hippie, Motown y Songs in the Key of Life, hasta que el rock creció e intentó matar al disco.",
      },
      {
        type: "gallery",
        images: [
          { src: art("thehistoryofrock-roll"), alt: "The History of Rock N Roll" },
          { src: art("thegrandmaharishi"), alt: "The Grand Maharishi" },
          { src: art("lookback"), alt: "Lookback" },
          { src: art("spirit"), alt: "Spirit" },
        ],
        caption: {
          en: "Artwork from the series and its companion shows.",
          es: "Arte de la serie y sus shows compañeros.",
        },
      },
      {
        type: "quote",
        en: "Before genres, it was all just Rock n Roll.",
        es: "Antes de los géneros, todo era simplemente Rock n Roll.",
        credit: "Episode 1 — The Birth of Rock N Roll",
      },
    ],
  },
  {
    slug: "live-at-the-station",
    number: "10",
    section: "archive",
    category: { en: "The Residents", es: "Los residentes" },
    title: { en: "Live at the Station", es: "En vivo desde la estación" },
    dek: {
      en: "Flamenco electronics, country blues, Ibiza deep sets and a conversation about coral reefs — the artists who passed through the Radio Tulum studio and stages.",
      es: "Electrónica flamenca, country blues, sets profundos de Ibiza y una conversación sobre arrecifes de coral — los artistas que pasaron por el estudio y los escenarios de Radio Tulum.",
    },
    date: "2016 — 2017",
    hero: art("sound-design"),
    blocks: [
      {
        type: "text",
        en: "Camilo Nu, one of Tulum's favourite artists, combined beats, synths and flamenco guitar into a genre of his own, live at Tulum Art Club. Mezcalona — a self-described 'rambling dog travelling with music' — brought country blues into the studio for a live album produced by the station. Resident Facu Laion, founder of KMT Records, fused tech house with folklore and organic, earthy sounds.",
        es: "Camilo Nu, uno de los artistas favoritos de Tulum, combinó beats, sintetizadores y guitarra flamenca en un género propio, en vivo desde Tulum Art Club. Mezcalona — autodescrito como 'perro vagabundo viajando con música' — trajo el country blues al estudio para un álbum en vivo producido por la estación. El residente Facu Laion, fundador de KMT Records, fusionó tech house con folclore y sonidos orgánicos y terrosos.",
      },
      {
        type: "gallery",
        images: [
          { src: art("sound-design"), alt: "Sound Design — Camilo Nu" },
          { src: art("flamenco"), alt: "Flamenco" },
          { src: art("gypsy-soul-copy"), alt: "Gypsy Soul" },
          { src: art("organic-monster-copy"), alt: "Organic Monster" },
        ],
        caption: {
          en: "Show artwork for the resident sessions.",
          es: "Arte de los shows de las sesiones residentes.",
        },
      },
      {
        type: "text",
        en: "From the darkest underground of Damajuana, Niño Árbol — Mexico's Best Techno DJ of 2016, Boiler Room and MUTEK alumnus — played back to back with Luzius. Ibiza-based Filipa Lazary brought her deep, eclectic style to Electroplasm Saturdays. And in one of the station's most beautiful meetings of minds, Mandeep sat down with Restore Coral founder Roberto Cerda to talk ocean, environment and philosophy, trading tracks along the way.",
        es: "Desde el underground más oscuro de Damajuana, Niño Árbol — Mejor DJ de Techno de México 2016, alumno de Boiler Room y MUTEK — tocó mano a mano con Luzius. Desde Ibiza, Filipa Lazary trajo su estilo profundo y ecléctico a los Electroplasm Saturdays. Y en uno de los encuentros más hermosos de la estación, Mandeep se sentó con Roberto Cerda, fundador de Restore Coral, a hablar del océano, el medio ambiente y la filosofía, intercambiando tracks en el camino.",
      },
      {
        type: "quote",
        en: "A rambling dog travelling with music.",
        es: "Un perro vagabundo viajando con música.",
        credit: "Mezcalona",
      },
    ],
  },
  {
    slug: "art-of-the-airwaves",
    number: "11",
    section: "design",
    category: { en: "Design", es: "Diseño" },
    title: { en: "The Art of the Airwaves", es: "El arte de las ondas" },
    dek: {
      en: "Radio is invisible — its artwork is not. A tour of the show posters that gave every Radio Tulum programme a face, from the Elemental Evolution series to the late-night shows.",
      es: "La radio es invisible — su arte no. Un recorrido por los carteles que dieron rostro a cada programa de Radio Tulum, de la serie Elemental Evolution a los shows de medianoche.",
    },
    date: "2016 — 2020",
    hero: art("fire"),
    heroPosition: "center 30%",
    blocks: [
      {
        type: "text",
        en: "Every show on the frequency carried its own visual identity, designed in-house. The four-part Elemental Evolution series — Air, Earth, Fire, Water — set the tone: bold, handmade, unmistakably of this coast.",
        es: "Cada programa de la frecuencia llevaba su propia identidad visual, diseñada en casa. La serie Elemental Evolution — Aire, Tierra, Fuego, Agua — marcó la pauta: audaz, artesanal, inconfundiblemente de esta costa.",
      },
      {
        type: "gallery",
        images: [
          { src: art("air"), alt: "Air — Elemental Evolution" },
          { src: art("earth"), alt: "Earth — Elemental Evolution" },
          { src: art("fire"), alt: "Fire — Elemental Evolution" },
          { src: art("water"), alt: "Water — Elemental Evolution" },
        ],
        caption: {
          en: "The Elemental Evolution series.",
          es: "La serie Elemental Evolution.",
        },
      },
      {
        type: "text",
        en: "Beyond the series, each programme earned a poster of its own — jazz hours, flamenco nights, documentary strands, erotic lounges. Together they read as a map of everything the station has broadcast.",
        es: "Más allá de la serie, cada programa ganó su propio cartel — horas de jazz, noches de flamenco, documentales, lounges eróticos. Juntos se leen como un mapa de todo lo que la estación ha transmitido.",
      },
      {
        type: "gallery",
        images: [
          { src: art("main-poster"), alt: "Main Poster" },
          { src: art("gypsy-soul-copy"), alt: "Gypsy Soul" },
          { src: art("flamenco"), alt: "Flamenco" },
          { src: art("jazzitup"), alt: "Jazz It Up" },
          { src: art("eroticlounge"), alt: "Erotic Lounge" },
          { src: art("electroplasm"), alt: "Electroplasm" },
          { src: art("thegrandmaharishi"), alt: "The Grand Maharishi" },
          { src: art("orchestra"), alt: "Orchestra" },
          { src: art("spirit"), alt: "Spirit" },
          { src: art("house-secrets"), alt: "House Secrets" },
          { src: art("tribecalledsweat"), alt: "A Tribe Called Sweat" },
          { src: art("thehistoryofrock-roll"), alt: "History of Rock & Roll" },
        ],
        caption: {
          en: "A selection of show artwork from the Radio Tulum archive.",
          es: "Una selección del arte de los programas del archivo de Radio Tulum.",
        },
      },
    ],
  },
  {
    slug: "the-kitchen",
    number: "12",
    section: "food",
    category: { en: "Food", es: "Cocina" },
    title: { en: "The Kitchen", es: "La cocina" },
    dek: {
      en: "Radio you can taste. At the Rabbit Hole Tea House, the station's kitchen — Samosa Shack, Mom's Indian Fusion — feeds the frequency before every broadcast.",
      es: "Radio que se puede probar. En el Rabbit Hole Tea House, la cocina de la estación — Samosa Shack, Mom's Indian Fusion — alimenta la frecuencia antes de cada transmisión.",
    },
    date: "2026",
    hero: g("1QcI8YIO8PUi1309BwOvv2FOX4-GvaG83"),
    blocks: [
      {
        type: "text",
        en: "Every salon night opens the same way: the kitchen first, the microphone after. A gourmet series shot in 2026 documents what comes out of it — Indian fusion, samosas, tea and the plates that gather people around the station's tables.",
        es: "Cada noche de salón abre igual: primero la cocina, después el micrófono. Una serie gourmet fotografiada en 2026 documenta lo que sale de ella — fusión india, samosas, té y los platos que reúnen a la gente alrededor de las mesas de la estación.",
      },
      {
        type: "gallery",
        images: [
          { src: g("1QcI8YIO8PUi1309BwOvv2FOX4-GvaG83"), alt: "Food at Radio Tulum" },
          { src: g("1NrklXZbrerPeXjuOb8A8hTi1zhm-IgaP"), alt: "Food at Radio Tulum" },
          { src: g("1OljS_RGmbqMBMJgzNgONBcSOCd363R_Q"), alt: "Food at Radio Tulum" },
          { src: g("1Iu-ldyYLnJc_wuslE1hQDhsstAw0MeZs"), alt: "Food at Radio Tulum" },
          { src: g("1TbaqeL-VDol7ydBW5dYFho-n1Ye8VsPn"), alt: "Food at Radio Tulum" },
          { src: g("1oDMrv8I8wHYvJHtKxpNMTwvf9HIrwXfG"), alt: "Food at Radio Tulum" },
          { src: g("1mLdwJRiRllwqCOuZr1wczByLTd7e1Qe-"), alt: "Food at Radio Tulum" },
          { src: g("1LZU2Uf5dcb7xM4wJy7NwjE9yof5uNWZt"), alt: "Food at Radio Tulum" },
          { src: g("164aUbEBWGLsETUqlUnp1g5nVTYgiiwQ0"), alt: "Food at Radio Tulum" },
          { src: g("1kYU1rntJklao-UlayohRRJXD4iNw7UJ0"), alt: "Food at Radio Tulum" },
          { src: g("1rE7HQMXPt_Qx0q23YsC-kY9iFqv95lLr"), alt: "Food at Radio Tulum" },
          { src: g("1-SWBxOh7BzqM76sskHjPzfO_7_7PKjf0"), alt: "Food at Radio Tulum" },
          { src: g("144EdIUY5AVFWuE6SGv06O7MF7ulaiKDV"), alt: "Food at Radio Tulum" },
          { src: g("1Za_NM3E1drYzdzX3jJQTnKH92-WysbrS"), alt: "Food at Radio Tulum" },
          { src: g("1Txc5-cGVbICU9gmzh91vgRPJIvdkpkhi"), alt: "Food at Radio Tulum" },
        ],
        caption: {
          en: "From the gourmet series, Rabbit Hole Tea House, 2026.",
          es: "De la serie gourmet, Rabbit Hole Tea House, 2026.",
        },
      },
    ],
  },
];

export const featuredArticle =
  articles.find((a) => a.featured) ?? articles[0];

export const otherArticles = articles.filter(
  (a) => a.slug !== featuredArticle.slug
);
