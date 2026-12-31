# Radio Tulum changelog

## Radio Shows page, home previews and Open Signal — 2026-12-30

- `/radio-shows` is now the Radio Shows page (it used to redirect to `/radio`). It has the 11 programmes and 59 recordings from Radio Tulum's list. Raz Ohara, Sakro, Tech Afrique and DJ Risa are inside Favorites. The main menu and footer link to it; `/radio` and its subpages stay online, out of the menu.
- One player for everything, fixed at the bottom: play, pause, previous, next, seek, and it moves on to the next episode by itself. It drives the SoundCloud and Mixcloud widgets from hidden frames. Shows and the live stream pause each other.
- Covers: drop an image in `src/assets/show-covers/`, named after the programme or episode. The names are in the README there. Without one, the artwork from SoundCloud or Mixcloud is used.
- The 15 recordings that are not in the new list, and three TV videos, are kept in `src/data/radio-shows-archive.ts`. No page shows them. `RecordedShows.astro` is kept to render them later.
- Home: the recorded shows section is replaced by two rows made to be swiped. Radio Shows is a crate of records (the vinyl rises from the sleeve that is in place) and TV a strip of screens (each one opens as it arrives, and shows a few moments of its video). Both are native scrollers with `scroll-snap`, so touch, trackpad, keyboard, arrows and the dial all work, and nothing depends on a hovering pointer. This replaced a first version that followed the mouse, which could not be explored on a phone.
- Every item on those rows opens what it shows: a record goes to its programme (`/radio-shows#<id>`), a screen to its video (`/tv?v=<id>`). `/tv` without `v` opens on the Open Signal pilot.
- TV opens with a new section, Open Signal, for Radio Tulum's community television series. Its first show is the pilot, played from Google Drive. Drive cannot start by itself, so it needs a press on its own play button. Add the next shows to `open-signal` in `tvSections`.
- TV videos start by themselves when picked (a card, the dial, or a link from Home). One YouTube player stays on the page and changes video, driven by messages (`enablejsapi=1`), because Safari only keeps the sound permission on a player that already has it. When a browser refuses to start with sound, the video starts muted and a "Tap for sound" button appears under the screen.
- iPhone and iPad: Google Drive's embedded player fails there, so the pilot shows "Watch on Google Drive" instead. Radio Tulum decided to keep the pilot on Drive (2026-12-30). If it ever moves to YouTube, replace the Drive entry in `open-signal` with a `tvVideo(...)` and it will start by itself everywhere.
- Mixcloud redirects its widget to another domain, so its frame needs `allow="autoplay *"`. Without the `*`, the audio loads but never plays.
- Show player on phones: the hidden players must stay inside the screen (phones freeze a frame that is fully out of view, and Mixcloud then never answers).
- One tap in Safari: it only allows sound from the player that was tapped, and only if that player can start at once. So Mixcloud's player waits loaded, and SoundCloud uses one player with Radio Tulum's whole account (`soundcloudCatalog`) that skips between tracks instead of reloading. Private tracks, sets and tracks from other accounts are not on that list; each gets its own player, prepared when its show comes near the screen. New public uploads to the account need nothing else. If the page has only just opened and nothing is ready yet, the dock says "Tap play to start". Other browsers keep the simpler SoundCloud player.
- The platforms' own players are never shown any more; on slow connections they appeared under ours as a second player.

## Radio Tulum TV page — 2026-12-30

- TV is now its own page (`/tv`), linked from the main menu, the footer and the sitemap. It was removed from the home page.
- The library holds the 40 videos from Radio Tulum's list, grouped as Music Videos, Favorites, Talks and DJ Sets following the handwritten notes. Three videos are filed in two sections: Tomás Aristimuño and Mariano Gil's reel (Favorites + Talks) and Just Emma (Favorites + DJ Sets).
- Picking a thumbnail plays the video on the TV at the top and pauses the live stream.
- Eight videos cannot play inside the site (YouTube player error 150, tested 2026-12-30): Jimi Hendrix Tribute, Feathered Sun, Raz Ohara, and all five DJ sets. They are last in their section, marked "Plays on YouTube". When YouTube allows one, remove `youtubeOnly` from it in `tvSections`.
- Not in the new list, so no longer on TV: Community TV pilot (back later the same day, in Open Signal), Palatchi Song 4, Reptilia Song 10, Esa Flais & Dimitri Berzerk.
- Content lives in `tvSections` in `src/data/site.ts`; it replaces `tvChannels`.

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
