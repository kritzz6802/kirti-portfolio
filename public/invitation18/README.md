# The Palace Garden — `/invitation18/`

**Format:** a traditional Hindu wedding invitation in **Gujarati + English**, played as a 9:16 illustrated film. It
follows a reference wedding-invitation reel scene by scene — the swing arch, the ink-blot Ganesha, the names with the
couple dancing, then one illustrated scene per function with the bride and groom in it — with Kirti & Dharmil's own
names, dates, venue and RSVP. All the artwork is original SVG; none of the reel's pictures are used. It is one of the
Kirti & Dharmil invitations; the gallery at `/invite/` links them all.

```
invitation18/
├── index.html      the stage: scenes, poster, player chrome
├── styles.css      typography, every scene's colours and animation, the cover, the player chrome
├── core.js         invitationData (names, parents, dates, venue, RSVP, Gujarati wording) + shared helpers
├── art.js          shared SVG pieces: arch, lights, chandelier, flowers, palace, terrace, sacred fire, lotus urns
├── people.js       Kirti and Dharmil, drawn per function: seated, dancing, the dip, in the car; the peacock
├── scenes-art.js   one illustrated backdrop per function (swing, garden, engagement, venue, mandap, haldi, sangeet, wedding)
├── script.js       the scenes (words + timing) and the player
└── assets/audio/wedding-loop.mp3   the shared original music loop
```

## How it plays

Each scene is its own illustrated page, played in the order of the reel, with the reel's moves: the garden rises as
the swing arch fades, an ink blot turns into Ganesha, the dancers rise from the bottom, the drive up to the venue, a
golden disco ball wipes into the Sangeet and the camera pulls back, a burst of light lifts the palace into the Wedding.

| # | Scene | What you see |
| --- | --- | --- |
| – | Poster | The couple on a floral swing, **Kirti & Dharmil**, *31 · 1 · 2 February 2027*. Tap **Open the invitation** (music starts) |
| 1 | Swing | The swing sways; the arch fades and the palace garden rises under it |
| 2 | Blessing | An ink blot becomes Ganesha, drawn stroke by stroke; **શ્રી ગણેશાય નમઃ** and *Shree Ganeshaya Namah* |
| 3 | The names | **Kirti Koyani** (D/o Mrs. Dimpalben & Kishorbhai Koyani) ties the knot with **Dharmil Jarsaniya** (S/o Mrs. Naynaben & Manojbhai Jarsaniya); the couple dance up from the bottom |
| 4 | Engagement | Sunday 31 January 2027. The couple exchange rings. 6:00 PM Engagement Ceremony, 7:00 PM Dinner |
| 5 | The venue | The wedding car drives up to the venue: Jagani Patel Samaj, same venue for all functions, with **Open in Google Maps** |
| 6 | Mandap & Mamera | Monday 1 February 2027, at dawn, the couple at the mandap. 7:00 AM Mandap, 11:00 AM Mamera, 12:00 PM Lunch |
| 7 | Haldi | 1 February, the couple in yellow by the pool. 3:00 PM Haldi Ceremony |
| 8 | Sangeet | 1 February night, the couple dance under disco balls. 6:00 PM Sangeet Ceremony, 7:00 PM Dinner |
| 9 | Wedding | Tuesday 2 February 2027, the couple by the sacred fire, fireworks. 12:00 PM Wedding Ceremony and Lunch |
| 10 | See you there | Countdown to the first function, RSVP **97243 67532** (Call / WhatsApp / Maps), and the hosts, Koyani Family & Jarsaniya Family. Stays here |

Scenes advance on their own (about 83 s before the last one); progress bars run along the top. **‹ ›** skip,
**❚❚** pauses, the arrow keys and the space bar work, and ↺ starts again. With `prefers-reduced-motion` the scenes
still advance but the movement inside them stops.

## Edit the content

All the wording is in `invitationData` at the top of `core.js`, in Gujarati (`gu`) and English (`en`):

- **Days and functions** — the `days` list (dates, times and Gujarati names). The scenes read events by position: day 1
  → Engagement; day 2 → Mandap, Mamera and Lunch, then Haldi, then Sangeet and Dinner; day 3 → Wedding. Changing a
  time or name is just an edit; adding a function means a new scene in `buildScenes()` (script.js) and a drawing in
  `scenes-art.js`.
- **Venue** — `venue.name` and `venue.mapUrl`. The name was read from the Google Maps link; add a Gujarati name or an
  address line if you want one on the card.
- **RSVP** — `rsvp.phone` (10 digits) and `rsvp.countryCode`.
- **Names and parents** — `bride`, `groom`, `brideParents`, `groomParents`, `hosts`.
- **Music** — `music.src`. The page honours `prefers-reduced-motion` and works opened from disk.

> The Gujarati wording (names, event names, blessing lines) was written for this card. Please have a Gujarati speaker
> proofread it, especially the spelling of the names (કીર્તિ, ધર્મિલ, કોયાણી, જારસાણીયા) before it is shared.

All artwork is SVG and CSS, so it stays sharp on any screen. Fonts (Cormorant Garamond, Great Vibes, Noto Serif
Gujarati) load from Google Fonts, like the other invitations.
