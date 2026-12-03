# The Palace Garden — `/invitation18/`

**Format:** a traditional Hindu wedding invitation in **Gujarati + English**, played as a 9:16 illustrated film, in the
style of the palace-garden video invitations: a carved sandstone arch with fairy lights and a crystal chandelier, a
pastel sky, a golden palace, lotus urns, and the couple holding hands beside the sacred fire. It is one of the
Kirti & Dharmil invitations; the gallery at `/invite/` links them all.

```
invitation18/
├── index.html   the stage: sky, painted layers, film, poster, player chrome
├── styles.css   typography, the sky at five hours, the camera (land slides down), scene reveals, chrome
├── art.js       the painted set as SVG: arch, lights, chandelier, flowers, palace, garden, terrace, fire, couple, urns
├── script.js    the scenes and the player
├── core.js      invitationData (names, parents, dates, venue, RSVP, Gujarati wording) + shared helpers
└── assets/audio/wedding-loop.mp3   the shared original music loop
```

## How it plays

The painted set stays on screen like one long camera shot. Each scene only adds its words and tells the set where to
look (`data-land`: the land slides down to make room for text) and what time of day it is (`data-sky`).

| # | Scene | What you see |
| --- | --- | --- |
| – | Poster | The reference composition: **Wedding**, Kirti & Dharmil, *31 January · 1 · 2 February 2027*. Tap **Open the invitation** (music starts) |
| 1 | Blessing | Ganesha draws itself in gold; **શ્રી ગણેશાય નમઃ** and a blessing line |
| 2 | The invitation | Mrs. Dimpalben & Kishorbhai Koyani invite you to the wedding of their daughter **Kirti** |
| 3 | The families | …to be united with **Dharmil**, son of Mrs. Naynaben & Manojbhai Jarsaniya |
| 4 | Engagement | Sunday 31 January 2027, dusk. 6:00 PM Engagement Ceremony, 7:00 PM Dinner |
| 5 | Pre-Wedding Functions | Monday 1 February 2027. The sky turns **dawn → noon → golden → dusk → night** as each function lights up: Mandap 7:00 AM, Mamera 11:00 AM, Lunch 12:00 PM, Haldi 3:00 PM, Sangeet 6:00 PM, Dinner 7:00 PM |
| 6 | Wedding | Tuesday 2 February 2027, noon, petals falling. 12:00 PM Wedding Ceremony and Lunch |
| 7 | The venue | Same venue for all functions: Jagani Patel Samaj, with an **Open in Google Maps** button |
| 8 | See you there | Countdown to the first function, RSVP **97243 67532** (Call / WhatsApp), and the hosts, Koyani Family & Jarsaniya Family. Stays here |

Scenes advance on their own (about 70 s); progress bars run along the top. **‹ ›** skip, **❚❚** pauses (the sky
timeline too), the arrow keys and the space bar work, and ↺ starts again. With `prefers-reduced-motion` the scenes
still advance but the movement inside them stops.

## Edit the content

All the wording is in `invitationData` at the top of `core.js`, in Gujarati (`gu`) and English (`en`):

- **Days and functions** — the `days` list. Add, remove or reorder events; each event's `sky` (`dawn`, `noon`,
  `golden`, `dusk`, `night`) sets the sky while it is highlighted. Scene length for the day grows with the number of events.
- **Venue** — `venue.name` and `venue.mapUrl`. The name was read from the Google Maps link; add a Gujarati name or an
  address line if you want one on the card.
- **RSVP** — `rsvp.phone` (10 digits) and `rsvp.countryCode`.
- **Names and parents** — `bride`, `groom`, `brideParents`, `groomParents`, `hosts`.
- **Music** — `music.src`. The page honours `prefers-reduced-motion` and works opened from disk.

> The Gujarati wording (names, event names, blessing lines) was written for this card. Please have a Gujarati speaker
> proofread it, especially the spelling of the names (કીર્તિ, ધર્મિલ, કોયાણી, જારસાણીયા) before it is shared.

All artwork is SVG and CSS, so it stays sharp on any screen. Fonts (Cormorant Garamond, Great Vibes, Noto Serif
Gujarati) load from Google Fonts, like the other invitations.
