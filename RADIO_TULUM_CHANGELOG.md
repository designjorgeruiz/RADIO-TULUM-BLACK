# Radio Tulum changelog

## Radio Shows library — 2026-12-18

- Added 22 recordings to the Radio Shows library (35 → 57), from the "Content -- audio so far" list sent by Radio Tulum on 2026-12-16: 14 from the Radio Tulum SoundCloud account (Mezcalona, Mogo Mogo, Crate Full of Records Ep 3, Hang With Me S01E16–E18, Metrika, Raz Ohara + Okazi, Matanza, AWAKE S3E01, Face to Face, Robin Schellenberg) and 8 from Mandeep's Mixcloud account (Late Show with Mandeep ×3, Showcase: The Doors, Journey of a Life Through Music S04E01, Eclectic Protest ×3).
- `recordedShows` now supports SoundCloud (`soundcloudShow`) and Mixcloud shows from accounts other than RADIOTULUM (`mixcloudShow(..., account)`). New series in the filter: Hang With Me, Late Show with Mandeep, Eclectic Protest.
- AWAKE S3E01 and Face to Face are private SoundCloud tracks: they only play through their share links, so the site embeds them by track ID + share token. If those tracks are made public, switch them to the plain permalink.
- The library footer links to both Mixcloud and SoundCloud.
- Player preview polish: the Mixcloud widget showed white corners and a second border inside the deck. The site runs `color-scheme: dark`, so browsers painted the light-scheme iframe canvas white around the widget's own rounded card. The player is now a 16px rounded, clipped frame with a hairline edge; the iframe matches the widget's scheme (transparent canvas) and bleeds 2px so only the frame's rounding shows, for Mixcloud and SoundCloud alike.

## Radio Tulum TV channel order — 2026-12-18

- Channels that YouTube will not play inside the site now come last: Just Emma, Feathered Sun and Duane's World (YouTube error 150, most likely music rights claims) and Esa Flais & Dimitri Berzerk (embedding turned off on the Radio Tulum channel). The first nine channels all play inline. To make the last four play inline, allow embedding / resolve the claims in YouTube Studio, or host them on Google Drive like CH 01.

## Home typewriter fix — 2026-12-18

- The founder heading ("Radio Tulum is not a place.") and the paragraphs below it could render with scrambled letters. `initHome` runs on both initial load and `astro:page-load`; when the second run started mid-animation, two typewriter loops wrote into the same element. Each `[data-tw="char"]` element is now typed only once (`data-tw-bound`), and reduced-motion users get the text without animation.

## Master website update

- Home leads with “Enter the Multiverse,” the live stream and six editorial entry points. The expandable timeline runs from 2015 through the vision for 2027.
- “Shows” is now “Radio.” The old route redirects to the new one. Current and historical work are separate, and old schedule placeholders are no longer rendered.
- The Radio archive supports keyword, year, content type, artist, programme, event, venue and music category. Existing artwork remains available with keyboard-operable notes. Bolé is filed under live performance and Awake remains in the archive.
- Added linked pages for programmes, performances and The Deep. Reused existing Camilo Nu and Nacho Arimany performance video references with their Magazine profiles.
- Magazine retains the existing stories and routes, with six editorial categories and links to related radio and archive material. July 2026 announcements are labelled as archival.
- The Listening Room introduces the collection, programmes in development and the session schedule. The Space connects staying, Salón, cinema, radio and live performance while keeping the existing booking and contact paths.
- Shop and Vinyls introduce the Record Store. The Library keeps its existing book catalog and introduces Typewriter Correspondence.
- Added a typed content catalog and draft/verification rules, native media support, time-aware event listings, sitemap entries and base-aware logo asset references.
