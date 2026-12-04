# The Autumn Engagement — `/invitation19/`

**Format:** an animated **engagement** invitation for Kirti & Dharmil, played as a 9:16 film in peach, maple-leaf orange and
gold. It follows the beats of a reference digital engagement-invitation reel (the wax-sealed curtain, Ganesha in a leaf wreath,
"Finally, the wait is over", clasped hands, "Save the Date", the formal invitation, the date card with the couple twirling)
with Kirti & Dharmil's own names, date and venue. The couple scenes use **the reel's own cartoon artwork** — the same
characters, outfits, palace terrace, lake and flower arch — with Kirti's and Dharmil's faces put in where the reel's characters
have faces, and the reel's text removed so every word is live HTML (see *The pictures* below). The twirl is a real animated clip,
as in the reel. One of the Kirti & Dharmil invitations; the gallery at `/invite/` links them all. The wedding-day film is
`/invitation18/`.

```
invitation19/
├── index.html     the stage: scenes, cover button, closing buttons, player chrome
├── styles.css     every scene's typography, colours and animation, falling leaves, the player chrome
├── core.js        invitationData (names, date, times, venue, RSVP, shloka) + shared helpers + the music player
├── art.js         drawn pieces: maple leaf, wax seal, KD monogram, leaf wreath, Ganesha strokes, gold divider, butterflies, icons
├── script.js      the seven scenes (words + timing) and the player
└── assets/
    ├── audio/wedding-loop.mp3   the shared original music loop (same file as invitation18)
    ├── scenes/*.jpg             the stills: seal, leaves, walk, hands, datecard, arch, twirl
    └── video/*.mp4              the looping clips laid over four of the stills: walk, hands, arch, twirl
```

## How it plays

Tap **Open the invitation** (the music starts — browsers don't allow sound without a tap). Scenes then advance on their own,
about 35 s up to the date card, which then stays. Progress bars run along the top; **‹ ›** skip, **❚❚** pauses (the arrow keys
and the space bar work too), ↺ starts again, the speaker mutes the music. With `prefers-reduced-motion` the scenes still
advance but the movement inside them stops.

| # | Scene | What you see | Arrives by |
| --- | --- | --- | --- |
| – | Cover | A wax seal with the **KD** monogram on peach silk curtains, **Open the invitation** | – |
| 1 | The seal | The curtain slides away to the right, seal and all | wipe |
| 2 | Ganesha | Hanging maple garlands; a gold light runs round a wreath of maple leaves as the leaves appear; Ganesha is drawn stroke by stroke; the shloka *वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा* is revealed line by line | under the curtain |
| 3 | Engagement moment | *ENGAGEMENT MOMENT* — "Finally / Wait is / Over" blur in word by word; the couple walk hand in hand through flowers and lanterns (a gently moving clip); petals and butterflies | dissolve |
| 4 | Getting engaged | Clasped hands (bangles, mehndi) at sunset, the curtain and leaves drifting (clip); KD monogram; **Kirti and Dharmil ARE GETTING Engaged** | slow dissolve; iris-close out |
| 5 | Save the Date | A gold ring draws itself; "Save the Date" inside it; **Sunday 31st January 2027** under the ring; orchid wreaths and lanterns | under the iris |
| 6 | The invitation | The name of the invitation, **ENGAGEMENT INVITATION**, on a gold plate; *You are cordially invited to the engagement ceremony of* **Kirti & Dharmil**; *With the blessings of* the **Koyani Family** (Mrs. Dimpalben & Kishorbhai Koyani) and the **Jarsaniya Family** (Mrs. Naynaben & Manojbhai Jarsaniya); the couple standing hand in hand on the palace terrace, smiling at each other (clip). Stays about 8.5 s | slides in from the right |
| 7 | The card | KD monogram, **Sunday 31st January 2027**, **6:00 P.M. onwards**, **Jagani Patel Samaj**, *Dinner at 7:00 P.M.* — while the bride twirls under the groom's raised hand (clip, loops). After about 7 s, **Venue map**, **RSVP** (call) and **WhatsApp** buttons appear | dissolve |

Maple leaves fall over most scenes, petals over scenes 3 and 5, and light dust twinkles throughout.

## Editing the details

Everything on the card comes from `invitationData` at the top of `core.js`:

- `date` and `events` — the first event's time is the "onwards" time; an event named *Dinner* adds the small dinner line.
- `venue.name` (shown on two lines, split before the last word) and `venue.mapUrl` (the **Venue map** button).
- `rsvp` — the **RSVP** and **WhatsApp** buttons; `title`, `brideParents` and `groomParents` — the gold plate and the two family
  blocks in scene 6 (a family is headed by the `surname` of `bride` / `groom`); `shloka` — the two lines in scene 2.
- `music.src` — swap in your own audio file.

Scene timings are the `ms` values in `script.js` (time until the next scene starts); word delays are the numbers passed to
`rv()` / `bl()` in the same file.

## The pictures and the clips

Every illustrated scene starts from a frame of the reference reel, so the art is the reel's art, not a look-alike:

- **Stills** (`assets/scenes/*.jpg`, 768 x 1360) were made with the FLUX.2 Klein image-editing model through the Apify actor
  `danitn11/flux2-klein-image-generator` (about half a cent each). The reel frame is the base picture and the prompt asks for
  two things only: remove all the text, monogram and ornaments, and — for `arch` and `twirl` — replace the two characters'
  faces with Kirti's and Dharmil's (a close-up of their faces and the clear photo of the couple are the extra references; the
  faces are cartoon likenesses, close but not exact). The `walk` couple in the reel has no faces, so it is used as drawn.
  `twirl` had one more pass to repaint the bride's pink veil peach. `seal` and `leaves` are the earlier generated sceneries.
- **Clips** (`assets/video/*.mp4`) were made from those stills with the Wan 2.2 Lightning image-to-video model through the Apify
  actor `danitn11/wan22-lightning-image-to-video`: `twirl` is 720p, the other three 480p, each about 5 s. Each clip's last frame
  is its first (the still), so it loops with no jump. The `.mp4` files were re-arranged with `moov` first, so a browser can
  start playing before the whole file has downloaded; the video itself is untouched.
- Each scene shows the still first; its clip fades in over it once it is really playing. The clips are fetched one or two
  scenes ahead (about 12 MB in all, the twirl being 6 MB), play only while their scene is on screen, and stop with the **❚❚**
  button. With `prefers-reduced-motion` the clips are not fetched or played and the stills stay still.
- The pictures contain no words; every word on the page is real HTML text.

## Notes

- **Fonts** come from Google Fonts (Allura, Cinzel, Great Vibes, Noto Serif Devanagari, Playfair Display). Offline, the page
  falls back to system serif and script fonts and still works.
- **Language:** English with the Sanskrit Ganesh shloka. There is no Gujarati on this page (unlike `/invitation18/`).
- **Music** is the shared loop from `/invitation18/`; it was not written for this film.
- **Artwork credit:** the characters, outfits and scenery come from a designer's reel (Instagram `@designbyrads`). That is fine
  for a private family invitation; ask the designer before sharing it widely or using it commercially.
