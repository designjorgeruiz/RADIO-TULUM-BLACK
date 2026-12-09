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
  | { type: "audio"; src: string; caption: Bi }
  | { type: "youtube"; id: string; caption?: Bi };

export type SectionKey = "portraits" | "music" | "archive" | "investigations" | "tulum" | "analog";

type ArticleBase = {
  slug: string;
  number: string; // editorial index, e.g. "01"
  section: SectionKey;
  category: Bi;
  title: Bi;
  dek: Bi; // standfirst under the title
  date: string; // display date, e.g. "Summer 2017"
  author?: string;
  year?: number;
  hero: string;
  heroPosition?: string; // css background-position override
  cardImageNote?: Bi;
  featured?: boolean;
};

export type ArtistProfile = {
  name: string;
  portraitCredit: string;
  role: Bi;
  location: Bi;
  introduction: Bi;
  facts: { label: Bi; value: Bi }[];
  origins: {
    title: Bi;
    body: Bi;
    image: string;
    imageAlt: Bi;
  };
  timeline: {
    marker: string;
    title: Bi;
    body: Bi;
  }[];
  quote: Bi;
  quoteCredit: string;
  vocabulary: {
    title: Bi;
    body: Bi;
  }[];
  works: {
    year: string;
    title: string;
    type: Bi;
    href?: string;
    radioTulum?: boolean;
  }[];
  collaborations: {
    name: string;
    note: Bi;
  }[];
  film: {
    title: string;
    body: Bi;
    credits: Bi;
    vimeoId?: string;
    youtubeId?: string;
  };
  live: {
    title: Bi;
    date: string;
    isoDate?: string;
    venue: string;
    format: Bi;
    caption: Bi;
    body: Bi;
    archiveNote: Bi;
    audioUrl: string;
    videoUrl: string;
    videoPosterUrl: string;
  };
  currentDirection: Bi;
  links: {
    label: string;
    href: string;
  }[];
  sources: {
    label: string;
    href: string;
  }[];
};

export type ArchiveArticle = ArticleBase & {
  format?: "archive";
  blocks: Block[];
};

export type ArtistArticle = ArticleBase & {
  format: "artist-profile";
  profile: ArtistProfile;
};

export type Article = ArchiveArticle | ArtistArticle;

export const sections: { key: SectionKey; label: Bi }[] = [
  { key: "portraits", label: { en: "Portraits", es: "Perfiles" } },
  { key: "music", label: { en: "Music", es: "Música" } },
  { key: "archive", label: { en: "From the Archive", es: "Del archivo" } },
  { key: "investigations", label: { en: "Investigations", es: "Investigaciones" } },
  { key: "tulum", label: { en: "Tulum", es: "Tulum" } },
  { key: "analog", label: { en: "The Analog Question", es: "La cuestión analógica" } },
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
const CAMILO = assetPath("/assets/magazine/camilo-nu");
const NACHO = assetPath("/assets/magazine/nacho-arimany");

// ── Google Drive-hosted media (link-shared, served via CDN) ──
const g = (id: string, w = 1600) =>
  `https://lh3.googleusercontent.com/d/${id}=w${w}`;

export const articles: Article[] = [
  {
    slug: "camilo-nu",
    number: "A01",
    section: "portraits",
    category: { en: "Artist Feature", es: "Perfil de artista" },
    title: { en: "Camilo Nu", es: "Camilo Nu" },
    dek: {
      en: "A guitar becomes a compass: flamenco, son jarocho, North African rhythm and electronic pulse meet in the work of a musician shaped by movement.",
      es: "Una guitarra se convierte en brújula: flamenco, son jarocho, ritmo norteafricano y pulso electrónico convergen en la obra de un músico formado por el movimiento.",
    },
    date: "Radio Tulum Archive",
    hero: `${CAMILO}/camilo-nu-portrait.jpg`,
    heroPosition: "center 38%",
    format: "artist-profile",
    profile: {
      name: "Camilo Nu",
      portraitCredit: "Image via Scorpios artist profile",
      role: {
        en: "Guitarist, multi-instrumentalist and producer",
        es: "Guitarrista, multiinstrumentista y productor",
      },
      location: {
        en: "Afro-Mexican artist · Mexico City born · Tulum frequency",
        es: "Artista afromexicano · Nacido en Ciudad de México · Frecuencia Tulum",
      },
      introduction: {
        en: "Camilo Nu makes music as a form of passage. Flamenco guitar sits at the centre, but the borders remain open: cello, oud, percussion, son jarocho and electronic production enter the same conversation. The result is less a fusion than a personal geography.",
        es: "Camilo Nu hace música como una forma de tránsito. La guitarra flamenca ocupa el centro, pero las fronteras permanecen abiertas: violonchelo, oud, percusión, son jarocho y producción electrónica entran en una misma conversación. El resultado es menos una fusión que una geografía personal.",
      },
      facts: [
        {
          label: { en: "Practice", es: "Práctica" },
          value: { en: "Live looping · acoustic and electronic composition", es: "Live looping · composición acústica y electrónica" },
        },
        {
          label: { en: "Instruments", es: "Instrumentos" },
          value: { en: "Flamenco guitar · cello · oud · percussion", es: "Guitarra flamenca · violonchelo · oud · percusión" },
        },
        {
          label: { en: "Sound", es: "Sonido" },
          value: { en: "Flamenco · son jarocho · gnawa · deep electronics", es: "Flamenco · son jarocho · gnawa · electrónica profunda" },
        },
      ],
      origins: {
        title: { en: "Before the guitar became a compass", es: "Antes de que la guitarra fuera una brújula" },
        body: {
          en: "Camilo studied cello at the Escuela Autónoma de Música and joined the cultural youth symphony led through Ollin Yoliztli. At fourteen he was already developing the orchestral ear that would remain beneath his later work. Discovering a Paco de Lucía record began a twelve-year dedication to flamenco; travel through Spain and Morocco then expanded the vocabulary through percussion and the oud. Those encounters established a method that still defines his work: listening first, then allowing traditions to speak to one another.",
          es: "Camilo estudió violonchelo en la Escuela Autónoma de Música y se integró a la sinfónica juvenil cultural vinculada con Ollin Yoliztli. A los catorce años ya desarrollaba el oído orquestal que permanecería debajo de su obra posterior. El descubrimiento de un disco de Paco de Lucía inició una dedicación de doce años al flamenco; los viajes por España y Marruecos ampliaron después el vocabulario mediante la percusión y el oud. Esos encuentros establecieron un método que aún define su trabajo: escuchar primero y permitir después que las tradiciones dialoguen.",
        },
        image: `${CAMILO}/camilo-nu-avatar.jpg`,
        imageAlt: { en: "Portrait of Camilo Nu", es: "Retrato de Camilo Nu" },
      },
      timeline: [
        {
          marker: "14",
          title: { en: "The orchestral ear", es: "El oído orquestal" },
          body: {
            en: "Cello in the Youth Symphony Orchestra of Mexico City introduces arrangement, tension and collective listening.",
            es: "El violonchelo en la Orquesta Sinfónica Juvenil de la Ciudad de México introduce el arreglo, la tensión y la escucha colectiva.",
          },
        },
        {
          marker: "Journey",
          title: { en: "South and east", es: "Hacia el sur y el este" },
          body: {
            en: "Twelve years of flamenco study lead into Southern Spain and North Africa, opening a path through Andalusian, Berber, gnawa and Sufi traditions.",
            es: "Doce años de estudio del flamenco conducen al sur de España y el norte de África, abriendo un recorrido por tradiciones andalusíes, bereberes, gnawa y sufíes.",
          },
        },
        {
          marker: "2016 / 22",
          title: { en: "The Third Root", es: "La Tercera Raíz" },
          body: {
            en: "A documentary journey traces the Spanish and African roots present in son jarocho and in Camilo's own musical identity.",
            es: "Un viaje documental rastrea las raíces españolas y africanas presentes en el son jarocho y en la propia identidad musical de Camilo.",
          },
        },
        {
          marker: "2018 / 21",
          title: { en: "The live instrument expands", es: "El instrumento en vivo se expande" },
          body: {
            en: "Live recordings move between concert electronics and the oud, preserving improvisation as the centre of the work.",
            es: "Las grabaciones en vivo transitan entre electrónica de concierto y oud, conservando la improvisación como centro de la obra.",
          },
        },
        {
          marker: "2023",
          title: { en: "Inner Circle", es: "Inner Circle" },
          body: {
            en: "Camilo Nu returns live to the Radio Tulum space for an Inner Circle session with Adi Dassler.",
            es: "Camilo Nu regresa en vivo al espacio de Radio Tulum para una sesión Inner Circle junto a Adi Dassler.",
          },
        },
        {
          marker: "2024 / 25",
          title: { en: "The catalog opens outward", es: "El catálogo se abre" },
          body: {
            en: "Recordings with Jorge Pardo, Donnie Clark, Mamselle Ruiz and Lara Wong move from flamenco and world music toward jazz and electronic territory.",
            es: "Grabaciones con Jorge Pardo, Donnie Clark, Mamselle Ruiz y Lara Wong transitan del flamenco y la música del mundo hacia territorios de jazz y electrónica.",
          },
        },
      ],
      quote: {
        en: "I don't define myself as a jazz musician or as a flamenco guitarist, but rather as an expresser.",
        es: "No me defino como músico de jazz ni como guitarrista flamenco, sino como alguien que expresa.",
      },
      quoteCredit: "Camilo Nu",
      vocabulary: [
        {
          title: { en: "Flamenco as structure", es: "Flamenco como estructura" },
          body: {
            en: "The guitar supplies discipline, attack and silence: a framework strong enough to hold every later encounter.",
            es: "La guitarra aporta disciplina, ataque y silencio: una estructura suficientemente sólida para contener cada encuentro posterior.",
          },
        },
        {
          title: { en: "Tradition as movement", es: "Tradición como movimiento" },
          body: {
            en: "Son jarocho, gnawa and North African modes are approached through collaboration and fieldwork rather than ornament.",
            es: "El son jarocho, el gnawa y los modos norteafricanos se abordan mediante colaboración y trabajo de campo, no como ornamento.",
          },
        },
        {
          title: { en: "Electronics as space", es: "Electrónica como espacio" },
          body: {
            en: "Loops, beats and synthesis extend the acoustic gesture without erasing the hand that produced it.",
            es: "Loops, beats y síntesis extienden el gesto acústico sin borrar la mano que lo produjo.",
          },
        },
      ],
      works: [
        {
          year: "2016",
          title: "The Third Root",
          type: { en: "Documentary · co-director, producer and composer", es: "Documental · codirector, productor y compositor" },
          href: "https://vimeo.com/703832641",
        },
        {
          year: "2022",
          title: "Caleo · Requiem (A Paco de Lucía) · Yemaya Quilare",
          type: { en: "Singles · flamenco and world music", es: "Sencillos · flamenco y músicas del mundo" },
        },
        {
          year: "2023",
          title: "Old Sessions",
          type: { en: "Album · Nomada Music", es: "Álbum · Nomada Music" },
          href: "https://open.spotify.com/artist/36AJbxjFBx88VwaU1byJMw",
        },
        {
          year: "2023",
          title: "Noches de Madrid",
          type: { en: "Single · with Jorge Pardo", es: "Sencillo · con Jorge Pardo" },
        },
        {
          year: "2024",
          title: "Lea",
          type: { en: "Single · with Jorge Pardo and Donnie Clark", es: "Sencillo · con Jorge Pardo y Donnie Clark" },
        },
        {
          year: "2024",
          title: "Llorona",
          type: { en: "Single · with Mamselle Ruiz", es: "Sencillo · con Mamselle Ruiz" },
        },
        {
          year: "2025",
          title: "Delirio · Gaza",
          type: { en: "Singles · jazz and electronic", es: "Sencillos · jazz y electrónica" },
        },
        {
          year: "Archive",
          title: "Camilo Nu Live Set · Habitas Concert Series",
          type: { en: "Official live recording", es: "Grabación oficial en vivo" },
          href: "https://soundcloud.com/camilonu/camilo-nu-live-set-habitas-tulum",
        },
        {
          year: "2023",
          title: "Inner Circle · Radio Tulum",
          type: { en: "Live session with Adi Dassler", es: "Sesión en vivo con Adi Dassler" },
          href: "https://api.radiotulum.com/media/camillo-nu-full-concert-nacho-arimany-show.mp4",
          radioTulum: true,
        },
      ],
      collaborations: [
        {
          name: "Jorge Pardo",
          note: { en: "Flamenco and jazz · Lea, Noches de Madrid", es: "Flamenco y jazz · Lea, Noches de Madrid" },
        },
        {
          name: "Donnie Clark",
          note: { en: "Featured on Lea", es: "Participación en Lea" },
        },
        {
          name: "Mamselle Ruiz",
          note: { en: "Voice on Llorona", es: "Voz en Llorona" },
        },
        {
          name: "Lara Wong",
          note: { en: "Collaboration on Delirio", es: "Colaboración en Delirio" },
        },
        {
          name: "Laura Mateo",
          note: { en: "Flamenxico · Mexican songs through flamenco forms", es: "Flamenxico · canciones mexicanas desde formas flamencas" },
        },
      ],
      film: {
        title: "The Third Root",
        body: {
          en: "The film follows Camilo through Mexico, Southern Spain and North Africa in search of the musical relationships held inside son jarocho — and the fragmented African heritage that makes that search personal. Performance becomes research; collaboration becomes the evidence. The project received the Latino Public Broadcasting Open Call Award.",
          es: "La película acompaña a Camilo por México, el sur de España y el norte de África en busca de las relaciones musicales contenidas en el son jarocho y de la herencia africana fragmentada que vuelve personal esa búsqueda. La interpretación se convierte en investigación; la colaboración, en evidencia. El proyecto recibió el premio Open Call de Latino Public Broadcasting.",
        },
        credits: {
          en: "Producer · co-director · cinematographer · editor · music director · protagonist",
          es: "Productor · codirector · director de fotografía · editor · director musical · protagonista",
        },
        vimeoId: "98789607",
      },
      live: {
        title: { en: "Live at Radio Tulum", es: "En vivo en Radio Tulum" },
        date: "15.03.2023",
        isoDate: "2023-03-15",
        venue: "Radio Tulum · Tulum, México",
        format: {
          en: "Inner Circle · Camilo Nu live + Adi Dassler",
          es: "Inner Circle · Camilo Nu en vivo + Adi Dassler",
        },
        caption: {
          en: "Full concert · Nacho Arimany show",
          es: "Concierto completo · show de Nacho Arimany",
        },
        body: {
          en: "The Radio Tulum room offered the natural setting for Camilo's language: close listening, live construction and a line between acoustic memory and electronic present. The session belongs to the station's living archive — less a concert document than a moment when the frequency and the artist occupied the same space.",
          es: "La sala de Radio Tulum ofreció el entorno natural para el lenguaje de Camilo: escucha cercana, construcción en vivo y una línea entre memoria acústica y presente electrónico. La sesión pertenece al archivo vivo de la estación: menos un documento de concierto que un momento en el que la frecuencia y el artista ocuparon el mismo espacio.",
        },
        archiveNote: {
          en: "Session photography, recording credits and set list are pending archive digitization. The player below presents companion listening from Camilo's official archive.",
          es: "Las fotografías de sesión, los créditos de grabación y el setlist están pendientes de digitalización. El reproductor presenta una escucha complementaria del archivo oficial de Camilo.",
        },
        audioUrl: "https://soundcloud.com/camilonu/camilo-nu-live-set-habitas-tulum",
        videoUrl: "https://api.radiotulum.com/media/camillo-nu-full-concert-nacho-arimany-show.mp4",
        videoPosterUrl: "https://api.radiotulum.com/media/camillo-nu-full-concert-nacho-arimany-show-poster.jpg",
      },
      currentDirection: {
        en: "Camilo's work continues to resist a single category. Old Sessions and the releases that followed move between acoustic flamenco, jazz collaboration and electronic production. The direction is visible in the method itself: musical heritage carried into contemporary space, local memory connected to long routes across the Mediterranean and Atlantic, and performance treated as a place where identity can remain in motion.",
        es: "La obra de Camilo continúa resistiendo una sola categoría. Old Sessions y los lanzamientos posteriores transitan entre flamenco acústico, colaboración jazzística y producción electrónica. La dirección es visible en el método mismo: patrimonio musical llevado al espacio contemporáneo, memoria local conectada con largas rutas por el Mediterráneo y el Atlántico, e interpretación entendida como un lugar donde la identidad puede permanecer en movimiento.",
      },
      links: [
        { label: "SoundCloud", href: "https://soundcloud.com/camilonu" },
        { label: "Spotify", href: "https://open.spotify.com/artist/36AJbxjFBx88VwaU1byJMw" },
        { label: "Instagram", href: "https://www.instagram.com/camilonu/" },
      ],
      sources: [
        { label: "Camilo Nu · Scorpios artist profile", href: "https://scorpios.com/artists/music/camilo-nu" },
        { label: "Camilo Nu · official SoundCloud", href: "https://soundcloud.com/camilonu" },
        { label: "Camilo Nu · Spotify catalog", href: "https://open.spotify.com/artist/36AJbxjFBx88VwaU1byJMw" },
        { label: "The Third Root · official creators", href: "https://www.thethirdrootmovie.com/laterceraraiz/creators.html" },
        { label: "The Third Root · Latino Public Broadcasting", href: "https://lpbp.org/awarded-projects/?key=2008" },
        { label: "Camilo Nu · Progressions interview", href: "https://wmichjazz.org/Newsletters/2018Feb-Mar.pdf" },
        { label: "The Third Root · Vimeo", href: "https://vimeo.com/703832641" },
        { label: "Inner Circle · Resident Advisor archive", href: "https://ra.co/events/mx/tulum?startDate=2023-03-15" },
      ],
    },
  },
  {
    slug: "nacho-arimany",
    number: "A02",
    section: "portraits",
    category: { en: "Artist Feature", es: "Perfil de artista" },
    title: { en: "Nacho Arimany", es: "Nacho Arimany" },
    dek: {
      en: "Rhythm becomes a common language: flamenco, world jazz, ancestral percussion and sound research meet in the hands of a musician devoted to connection.",
      es: "El ritmo se vuelve un lenguaje común: flamenco, world jazz, percusión ancestral e investigación sonora convergen en las manos de un músico dedicado a la conexión.",
    },
    date: "Radio Tulum Archive",
    hero: `${NACHO}/nacho-arimany-calebasse.jpg`,
    heroPosition: "center 48%",
    cardImageNote: {
      en: "Slow Encounters portrait",
      es: "Retrato de Slow Encounters",
    },
    format: "artist-profile",
    profile: {
      name: "Nacho Arimany",
      portraitCredit: "Photography via Nacho Arimany · Slow Encounters",
      role: {
        en: "Percussionist, multi-instrumentalist, composer and sound researcher",
        es: "Percusionista, multiinstrumentista, compositor e investigador sonoro",
      },
      location: {
        en: "Madrid born · shaped across flamenco, West Africa and New York · Tulum frequency",
        es: "Nacido en Madrid · formado entre el flamenco, África Occidental y Nueva York · frecuencia Tulum",
      },
      introduction: {
        en: "Nacho Arimany approaches rhythm as a meeting place. A classical childhood gave way to street percussion, flamenco and years of listening across cultures; composition then opened into psychoacoustics, embodied practice and large-scale musical dialogue. The pulse remains the constant: something learned with the whole body and shared in community.",
        es: "Nacho Arimany aborda el ritmo como un lugar de encuentro. Una infancia clásica dio paso a la percusión callejera, el flamenco y años de escucha entre culturas; después, la composición se abrió a la psicoacústica, la práctica corporal y el diálogo musical a gran escala. El pulso permanece como constante: algo que se aprende con todo el cuerpo y se comparte en comunidad.",
      },
      facts: [
        {
          label: { en: "Practice", es: "Práctica" },
          value: {
            en: "Ethnic percussion · composition · voice · psychoacoustics",
            es: "Percusión étnica · composición · voz · psicoacústica",
          },
        },
        {
          label: { en: "Instruments", es: "Instrumentos" },
          value: {
            en: "Calebasse · udu · darbuka · cajón · guitar · piano · voice",
            es: "Calabaza · udu · darbuka · cajón · guitarra · piano · voz",
          },
        },
        {
          label: { en: "Sound", es: "Sonido" },
          value: {
            en: "Flamenco · world jazz · West African and Middle Eastern rhythm",
            es: "Flamenco · world jazz · ritmos de África Occidental y Medio Oriente",
          },
        },
      ],
      origins: {
        title: {
          en: "From the score to the circle",
          es: "De la partitura al círculo",
        },
        body: {
          en: "Arimany began piano at six and soon sang with Spain's national choir and orchestra. The formal path was accomplished but isolating. At fifteen, an African drum circle in Paris changed the scale of music: rhythm was no longer an abstraction but a communal force. Back in Madrid he studied North African and Middle Eastern percussion with a Sufi teacher, then followed the pulse through Afro-Cuban practice, Senegal and Turkey. Flamenco brought those routes home, giving him a demanding language in which dancer, singer, musician and audience construct time together.",
          es: "Arimany comenzó con el piano a los seis años y pronto cantó con el coro y la orquesta nacionales de España. El camino formal era exigente, pero también solitario. A los quince años, un círculo de percusión africana en París cambió la escala de la música: el ritmo dejó de ser una abstracción para convertirse en una fuerza comunitaria. De regreso en Madrid estudió percusión norteafricana y de Medio Oriente con un maestro sufí, y después siguió el pulso mediante la práctica afrocubana y viajes por Senegal y Turquía. El flamenco llevó esas rutas de vuelta a casa, ofreciéndole un lenguaje exigente en el que bailaor, cantaor, músico y público construyen juntos el tiempo.",
        },
        image: `${NACHO}/nacho-arimany-instruments.jpg`,
        imageAlt: {
          en: "Nacho Arimany seated among natural percussion instruments",
          es: "Nacho Arimany sentado entre instrumentos de percusión naturales",
        },
      },
      timeline: [
        {
          marker: "6",
          title: { en: "The classical beginning", es: "El comienzo clásico" },
          body: {
            en: "Piano, voice and orchestral performance establish an early ear for arrangement, discipline and resonance.",
            es: "Piano, voz e interpretación orquestal establecen un oído temprano para el arreglo, la disciplina y la resonancia.",
          },
        },
        {
          marker: "15",
          title: { en: "The circle opens", es: "El círculo se abre" },
          body: {
            en: "An African drum circle in Paris reveals music as celebration, belonging and shared physical energy.",
            es: "Un círculo de percusión africana en París revela la música como celebración, pertenencia y energía física compartida.",
          },
        },
        {
          marker: "2006 / 07",
          title: { en: "A language of his own", es: "Un lenguaje propio" },
          body: {
            en: "A solo world-jazz-flamenco project emerges, followed by the debut album Silence-Light in New York.",
            es: "Surge un proyecto solista de world jazz y flamenco, seguido por el álbum debut Silence-Light en Nueva York.",
          },
        },
        {
          marker: "2009 / 14",
          title: { en: "Sound enters the laboratory", es: "El sonido entra al laboratorio" },
          body: {
            en: "New York studies in healing through sound lead into inTime, built from spectral analysis and more than one hundred instruments.",
            es: "Los estudios en Nueva York sobre sanación mediante sonido conducen a inTime, construido con análisis espectral y más de cien instrumentos.",
          },
        },
        {
          marker: "2017",
          title: { en: "The global stage", es: "El escenario global" },
          body: {
            en: "Performances move through Carnegie Hall, Lincoln Center, the Dolby Theatre and a guest appearance at the Latin Grammy Awards.",
            es: "Las presentaciones pasan por Carnegie Hall, Lincoln Center, el Dolby Theatre y una participación especial en los Latin Grammy.",
          },
        },
        {
          marker: "2023",
          title: { en: "Roots in Our Hands", es: "Roots in Our Hands" },
          body: {
            en: "At Baalbeck, Arimany conceives and directs a large musical dialogue between Spanish and Lebanese traditions.",
            es: "En Baalbeck, Arimany concibe y dirige un gran diálogo musical entre tradiciones españolas y libanesas.",
          },
        },
      ],
      quote: {
        en: "I see myself like this bridge and translator between cultures, colors and rhythms.",
        es: "Me veo como un puente y traductor entre culturas, colores y ritmos.",
      },
      quoteCredit: "Nacho Arimany",
      vocabulary: [
        {
          title: { en: "Rhythm as common ground", es: "El ritmo como territorio común" },
          body: {
            en: "Flamenco compás, West African pulse and Middle Eastern cycles become ways for musicians from different lineages to enter the same conversation.",
            es: "El compás flamenco, el pulso de África Occidental y los ciclos de Medio Oriente se convierten en formas para que músicos de distintos linajes entren en una misma conversación.",
          },
        },
        {
          title: { en: "Natural instruments as spectrum", es: "Instrumentos naturales como espectro" },
          body: {
            en: "Wood, clay, gourds, seeds, metals and skin carry distinct harmonics. Arimany treats their material character as part of the composition.",
            es: "Madera, barro, calabazas, semillas, metales y piel contienen armónicos distintos. Arimany trata su carácter material como parte de la composición.",
          },
        },
        {
          title: { en: "Sound as embodied research", es: "El sonido como investigación corporal" },
          body: {
            en: "Voice, breath, movement and listening link performance to attention, regulation and the search for an authentic creative state.",
            es: "Voz, respiración, movimiento y escucha vinculan la interpretación con la atención, la regulación y la búsqueda de un estado creativo auténtico.",
          },
        },
      ],
      works: [
        {
          year: "2007",
          title: "Silence-Light",
          type: {
            en: "Album · World-Flamenco Septet · Fresh Sound Records",
            es: "Álbum · World-Flamenco Septet · Fresh Sound Records",
          },
          href: "https://nachoarimany.com/music/silence-light/",
        },
        {
          year: "2014",
          title: "inTime",
          type: {
            en: "Rhythm-based listening programme · Advanced Brain Technologies",
            es: "Programa de escucha basado en ritmo · Advanced Brain Technologies",
          },
          href: "https://advancedbrain.com/blog/the-music-of-intime-production-insights/",
        },
        {
          year: "Archive",
          title: "New World Jazz",
          type: {
            en: "Quartet and recorded catalogue · flamenco, Africa and South India",
            es: "Cuarteto y catálogo grabado · flamenco, África y sur de India",
          },
          href: "https://nachoarimany.com/music/new-world-jazz/",
        },
        {
          year: "2022",
          title: "Al Massar (The Path)",
          type: {
            en: "Collaborative release with Fadi Rifaai",
            es: "Lanzamiento colaborativo con Fadi Rifaai",
          },
        },
        {
          year: "2023",
          title: "Black Out and Rise (Beirut)",
          type: {
            en: "Nacho Arimany Ensemble · official video",
            es: "Nacho Arimany Ensemble · video oficial",
          },
          href: "https://www.youtube.com/watch?v=sSMSENP8UKo",
        },
        {
          year: "2023",
          title: "Roots in Our Hands",
          type: {
            en: "Composition and musical direction · Baalbeck International Festival",
            es: "Composición y dirección musical · Festival Internacional de Baalbeck",
          },
          href: "https://www.youtube.com/watch?v=mqL1zAO6Wao",
        },
        {
          year: "Archive",
          title: "Nacho Arimany · Live at Radio Tulum",
          type: {
            en: "Live performance video",
            es: "Video de actuación en vivo",
          },
          href: "https://api.radiotulum.com/media/nacho-arimany-short-video-copy.mp4",
          radioTulum: true,
        },
      ],
      collaborations: [
        {
          name: "Lionel Loueke",
          note: {
            en: "Guitar · Silence-Light and world-jazz recordings",
            es: "Guitarra · Silence-Light y grabaciones de world jazz",
          },
        },
        {
          name: "Alex Doman & Sheila Allen",
          note: {
            en: "Co-producers and research collaborators · inTime",
            es: "Coproductores y colaboradores de investigación · inTime",
          },
        },
        {
          name: "Fadi Rifaai",
          note: {
            en: "Composition and performance · Al Massar",
            es: "Composición e interpretación · Al Massar",
          },
        },
        {
          name: "Yasmina Sabbah",
          note: {
            en: "Orchestral direction · Roots in Our Hands",
            es: "Dirección orquestal · Roots in Our Hands",
          },
        },
        {
          name: "Camilo Nu",
          note: {
            en: "The Nacho Arimany Show · Radio Tulum archive",
            es: "The Nacho Arimany Show · archivo de Radio Tulum",
          },
        },
      ],
      film: {
        title: "A Celebration of Unity Through Music",
        body: {
          en: "This short documentary follows the making of Roots in Our Hands, a project conceived as dialogue rather than fusion. Spanish, flamenco and Lebanese traditions retain their own weight while a shared rhythmic architecture allows voices, movement and percussion to meet. The film captures Arimany's practice at its largest scale: composition as an act of cultural listening.",
          es: "Este cortometraje documental acompaña la creación de Roots in Our Hands, un proyecto concebido como diálogo y no como fusión. Las tradiciones españolas, flamencas y libanesas conservan su propio peso mientras una arquitectura rítmica compartida permite que voces, movimiento y percusión se encuentren. La película captura la práctica de Arimany en su mayor escala: la composición como acto de escucha cultural.",
        },
        credits: {
          en: "Concept · composition · production · musical and artistic direction",
          es: "Concepto · composición · producción · dirección musical y artística",
        },
        youtubeId: "NC5nE57FcLQ",
      },
      live: {
        title: {
          en: "Live at Radio Tulum",
          es: "En vivo en Radio Tulum",
        },
        date: "Radio Tulum Archive",
        venue: "Radio Tulum · Tulum, México",
        format: {
          en: "Live performance · Radio Tulum",
          es: "Actuación en vivo · Radio Tulum",
        },
        caption: {
          en: "Nacho Arimany · Live at Radio Tulum",
          es: "Nacho Arimany · En vivo en Radio Tulum",
        },
        body: {
          en: "At Radio Tulum, Arimany brings rhythm back to its most immediate form: vibration, gesture and close listening shared in the room. The performance captures the physical intelligence at the center of his practice, where percussion becomes both a musical language and a way of connecting people.",
          es: "En Radio Tulum, Arimany devuelve el ritmo a su forma más inmediata: vibración, gesto y escucha cercana compartidos en la sala. La actuación captura la inteligencia física que ocupa el centro de su práctica, donde la percusión se convierte tanto en lenguaje musical como en una forma de conectar a las personas.",
        },
        archiveNote: {
          en: "This short performance video is preserved in the Radio Tulum digital archive.",
          es: "Este breve video de la actuación se conserva en el archivo digital de Radio Tulum.",
        },
        audioUrl: "https://api.soundcloud.com/users/52449954",
        videoUrl: "https://api.radiotulum.com/media/nacho-arimany-short-video-copy.mp4",
        videoPosterUrl: "https://api.radiotulum.com/media/nacho-arimany-short-video-copy-poster.jpg",
      },
      currentDirection: {
        en: "Arimany's work now moves between large ensemble composition, sound and neurobiology, intimate voice practice and cross-cultural performance. Roots in Our Hands makes the direction visible: not a collection of borrowed styles, but a designed encounter in which each tradition remains audible. The same principle runs from a single calebasse on water to a ninety-person stage — listen for the pulse that can hold difference.",
        es: "La obra de Arimany se mueve hoy entre la composición para grandes ensambles, el sonido y la neurobiología, la práctica íntima de la voz y la interpretación intercultural. Roots in Our Hands vuelve visible esa dirección: no una colección de estilos prestados, sino un encuentro diseñado en el que cada tradición permanece audible. El mismo principio recorre desde una sola calabaza sobre el agua hasta un escenario de noventa personas: escuchar el pulso capaz de sostener la diferencia.",
      },
      links: [
        { label: "Official site", href: "https://nachoarimany.com" },
        { label: "Spotify", href: "https://open.spotify.com/artist/6FI1heiYZLk3HJcw8YuOom" },
        { label: "Instagram", href: "https://www.instagram.com/nachoarimany/" },
        { label: "YouTube", href: "https://www.youtube.com/channel/UCxin_va3-Wn2dMtl_mwb8Tg" },
      ],
      sources: [
        { label: "Nacho Arimany · official biography", href: "https://nachoarimany.com/bio/" },
        { label: "Nacho Arimany · official music archive", href: "https://nachoarimany.com/music/" },
        { label: "Nacho Arimany · official video archive", href: "https://nachoarimany.com/videos/" },
        { label: "Baalbeck International Festival · Roots in Our Hands", href: "https://www.baalbeck.org.lb/programs/roots-in-our-hands/" },
        { label: "Advanced Brain Technologies · inTime production", href: "https://advancedbrain.com/blog/the-music-of-intime-production-insights/" },
        { label: "Voyage LA · Nacho Arimany interview", href: "https://voyagela.com/interview/meet-nacho-arimany-arimany-method-topanga-canyon/" },
        { label: "Radio Tulum · Nacho Arimany live archive", href: "https://api.radiotulum.com/media/nacho-arimany-short-video-copy.mp4" },
      ],
    },
  },
  {
    slug: "summer-2026",
    number: "01",
    section: "tulum",
    category: { en: "The Season", es: "La temporada" },
    title: { en: "Summer on the Frequency", es: "Verano en la frecuencia" },
    dek: {
      en: "Cinema nights, live shows and a crate full of records, as announced on Radio Tulum’s flyers from July 2026.",
      es: "Noches de cine, shows en vivo y una caja llena de discos, anunciados en los flyers de Radio Tulum de julio de 2026.",
    },
    date: "July 2026",
    year: 2026,
    hero: g("1yxKaLq6vXhpYqijtMLP5Ne6sxVRlDRIa"),
    featured: true,
    blocks: [
      {
        type: "text",
        en: "In July 2026, the station kept announcing its events with flyers. The archive includes the schedule for July 10–14, the cinema series and the live radio salons at the Rabbit Hole.",
        es: "En julio de 2026, la estación seguía anunciando sus eventos con flyers. El archivo incluye la programación del 10 al 14 de julio, el ciclo de cine y los salones de radio en vivo en el Rabbit Hole.",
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
    section: "tulum",
    category: { en: "Cinema", es: "Cine" },
    title: { en: "Cinema Nights", es: "Noches de cine" },
    dek: {
      en: "Every screening announced like a première. The cinema series at Radio Tulum, poster by poster, in the station's unmistakable red.",
      es: "Cada proyección anunciada como un estreno. El ciclo de cine de Radio Tulum, cartel por cartel, en el rojo inconfundible de la estación.",
    },
    date: "June — July 2026",
    year: 2026,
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
    section: "tulum",
    category: { en: "Season Recap", es: "Recuento de temporada" },
    title: { en: "One Week in July, 2024", es: "Una semana de julio, 2024" },
    dek: {
      en: "Events, stories and screenings — the announcements for the week of July 16th–21st, 2024, straight from the station's design desk.",
      es: "Eventos, historias y proyecciones — los anuncios de la semana del 16 al 21 de julio de 2024, directo de la mesa de diseño de la estación.",
    },
    date: "July 2024",
    year: 2024,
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
    section: "tulum",
    category: { en: "Radio Tulum Salón", es: "Radio Tulum Salón" },
    title: { en: "Dinner & Poetry Slam", es: "Dinner & Poetry Slam" },
    dek: {
      en: "The first national poetry slam in Mexico, announced from a tea house in Tulum — dinner first, poets after, everything on air.",
      es: "El primer slam nacional de poesía en México, anunciado desde una casa de té en Tulum — primero la cena, después los poetas, todo al aire.",
    },
    date: "December 2024",
    year: 2024,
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
    section: "tulum",
    category: { en: "Radio Tulum Salón", es: "Radio Tulum Salón" },
    title: { en: "BEE Tulum, On the Runway", es: "BEE Tulum, en pasarela" },
    dek: {
      en: "A fashion collection presented between a harp and a mannequin's shadow — dinner at five, runway at eight, cocktails throughout.",
      es: "Una colección de moda presentada entre un arpa y la sombra de un maniquí — cena a las cinco, pasarela a las ocho, cócteles toda la noche.",
    },
    date: "December 2024",
    year: 2024,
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
    section: "tulum",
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
    year: 2016,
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
    section: "music",
    category: { en: "Radio Series", es: "Serie de radio" },
    title: { en: "The History of Rock N Roll", es: "La historia del Rock N Roll" },
    dek: {
      en: "Six episodes, live from Batey: from Elvis to the death of disco, the station's 2016 series that retold rock's whole story to a mojito bar in the jungle.",
      es: "Seis episodios, en vivo desde Batey: de Elvis a la muerte del disco, la serie de 2016 con la que la estación recontó toda la historia del rock a un bar de mojitos en la selva.",
    },
    date: "2016",
    hero: art("lookback"),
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
          { src: art("lookback"), alt: "The History of Rock N Roll" },
          { src: art("thegrandmaharishi"), alt: "The Grand Maharishi" },
          { src: art("lookback"), alt: "Lookback" },
          { src: art("spirit_orig"), alt: "Spirit" },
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
    section: "music",
    category: { en: "The Residents", es: "Los residentes" },
    title: { en: "Live at the Station", es: "En vivo desde la estación" },
    dek: {
      en: "Flamenco electronics, country blues, Ibiza deep sets and a conversation about coral reefs — the artists who passed through the Radio Tulum studio and stages.",
      es: "Electrónica flamenca, country blues, sets profundos de Ibiza y una conversación sobre arrecifes de coral — los artistas que pasaron por el estudio y los escenarios de Radio Tulum.",
    },
    date: "2016 — 2017",
    hero: art("flamenco"),
    blocks: [
      {
        type: "text",
        en: "Camilo Nu, one of Tulum's favourite artists, combined beats, synths and flamenco guitar into a genre of his own, live at Tulum Art Club. Mezcalona — a self-described 'rambling dog travelling with music' — brought country blues into the studio for a live album produced by the station. Resident Facu Laion, founder of KMT Records, fused tech house with folklore and organic, earthy sounds.",
        es: "Camilo Nu, uno de los artistas favoritos de Tulum, combinó beats, sintetizadores y guitarra flamenca en un género propio, en vivo desde Tulum Art Club. Mezcalona — autodescrito como 'perro vagabundo viajando con música' — trajo el country blues al estudio para un álbum en vivo producido por la estación. El residente Facu Laion, fundador de KMT Records, fusionó tech house con folclore y sonidos orgánicos y terrosos.",
      },
      {
        type: "gallery",
        images: [
          { src: art("flamenco"), alt: "Elemental Sounds & Rhythms — Radio Tulum archive" },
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
    section: "analog",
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
          { src: art("spirit_orig"), alt: "Spirit" },
          { src: art("house-secrets"), alt: "House Secrets" },
          { src: art("tribecalledsweat"), alt: "A Tribe Called Sweat" },
          { src: art("lookback"), alt: "History of Rock & Roll" },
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
    section: "tulum",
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
