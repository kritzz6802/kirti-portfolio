# The Autumn Engagement — `/invitation19/`

**Format:** an animated **engagement** invitation for Kirti & Dharmil, played as a 9:16 film in peach, maple-leaf orange and
gold. It follows the beats of a reference digital engagement-invitation reel (the wax-sealed curtain, Ganesha in a leaf wreath,
"Finally, the wait is over", clasped hands, "Save the Date", the formal invitation, the date card with the couple twirling)
with Kirti & Dharmil's own names, date and venue. The pictures are original — AI-made cartoons of the couple and generated
scenery (see *The pictures* below); none of the reel's artwork is used. One of the Kirti & Dharmil invitations; the gallery at
`/invite/` links them all. The wedding-day film is `/invitation18/`.

```
invitation19/
├── index.html     the stage: scenes, cover button, closing buttons, player chrome
├── styles.css     every scene's typography, colours and animation, falling leaves, the player chrome
├── core.js        invitationData (names, date, times, venue, RSVP, shloka) + shared helpers + the music player
├── art.js         drawn pieces: maple leaf, wax seal, KD monogram, leaf wreath, Ganesha strokes, gold divider, butterflies, icons
├── script.js      the seven scenes (words + timing) and the player
└── assets/
    ├── audio/wedding-loop.mp3   the shared original music loop (same file as invitation18)
    └── scenes/*.jpg             seal, leaves, walk, hands, datecard, arch, twirl-0 … twirl-4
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
| 3 | Engagement moment | *ENGAGEMENT MOMENT* — "Finally / Wait is / Over" blur in word by word; the couple walk hand in hand under a flower arch; petals and butterflies | dissolve |
| 4 | Getting engaged | Clasped hands (bangles, mehndi) over a lake at sunset; KD monogram; **Kirti and Dharmil ARE GETTING Engaged** | slow dissolve; iris-close out |
| 5 | Save the Date | A gold ring draws itself; "Save the Date" inside it; orchids and lanterns | under the iris |
| 6 | The invitation | *You are cordially invited to the engagement ceremony of* **Kirti & Dharmil**, Koyani & Jarsaniya Families, the couple walking under a palace arch | slides in from the right |
| 7 | The card | KD monogram, **Sunday 31st January 2027**, **6:00 P.M. onwards**, **Jagani Patel Samaj**, *Dinner at 7:00 P.M.* — while the couple twirl (five poses fading into each other). After about 7 s, **Venue map**, **RSVP** (call) and **WhatsApp** buttons appear | dissolve |

Maple leaves fall over most scenes, petals over scenes 3 and 5, and light dust twinkles throughout.

## Editing the details

Everything on the card comes from `invitationData` at the top of `core.js`:

- `date` and `events` — the first event's time is the "onwards" time; an event named *Dinner* adds the small dinner line.
- `venue.name` (shown on two lines, split before the last word) and `venue.mapUrl` (the **Venue map** button).
- `rsvp` — the **RSVP** and **WhatsApp** buttons; `hosts` — the line under the names in scene 6; `shloka` — the two lines in scene 2.
- `music.src` — swap in your own audio file.

Scene timings are the `ms` values in `script.js` (time until the next scene starts); word delays are the numbers passed to
`rv()` / `bl()` in the same file.

## The pictures

`assets/scenes/*.jpg` are 768 x 1344 (9:16), made with the FLUX.2 Klein model through the Apify actor
`danitn11/flux2-klein-image-generator` (under $0.10 of credit in all, including retries):

- `seal`, `leaves`, `hands`, `datecard` — text-to-image scenery with no people (silk curtains, maple garlands, clasped hands
  under a palace arch, orchids over a lake terrace), with the middle left empty for the words.
- `walk`, `arch`, `twirl-*` — cartoon Kirti and Dharmil. One clear photo of the couple is the base so the faces carry over, a
  painted cartoon picture is the style reference and a close-up of the two faces is a third reference (the same recipe as
  `/invitation18/`), so the faces are cartoon likenesses — close but not exact.
- `twirl-0 … twirl-4` — the same couple and scene in five poses (standing, lifted hand, mid-spin with her back turned, full
  flare, finishing). The standing picture sits underneath and the other four fade over it in turn (`.tw` in `styles.css`).
  For the card the couple was shrunk to the left and the model repainted the sky and lake around them, so the date text sits
  in clear sky. `walk` and the `twirl` pictures are shifted down (mirrored sky added on top, bottom cropped) so the words
  stay clear of the faces and the flower arches.

Generated text is unreliable, so every word on the page is real HTML text; the pictures contain none.

## Notes

- **Fonts** come from Google Fonts (Allura, Cinzel, Great Vibes, Noto Serif Devanagari, Playfair Display). Offline, the page
  falls back to system serif and script fonts and still works.
- **Language:** English with the Sanskrit Ganesh shloka. There is no Gujarati on this page (unlike `/invitation18/`).
- **Music** is the shared loop from `/invitation18/`; it was not written for this film.
