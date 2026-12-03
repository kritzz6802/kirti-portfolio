# The Palace Garden — `/invitation18/`

**Format:** a traditional Hindu wedding invitation in **Gujarati + English**, played as a 9:16 film. It follows a
reference wedding-invitation reel scene by scene — the swing, the ink-blot Ganesha, the names, then one picture per
function with the bride and groom in their own outfits — with Kirti & Dharmil's own names, dates, venue and RSVP.
The couple's pictures are AI-made cartoon illustrations (see *The couple's pictures* below); the Ganesha scene and the venue drive are
drawn as SVG. None of the reel's pictures are used. It is one of the Kirti & Dharmil invitations; the gallery at
`/invite/` links them all.

```
invitation18/
├── index.html      the stage: scenes, poster, player chrome
├── styles.css      typography, every scene's colours and animation, the cover, the player chrome
├── core.js         invitationData (names, parents, dates, venue, RSVP, Gujarati wording) + shared helpers
├── art.js          shared SVG pieces: arch, lights, chandelier, flowers, palace, terrace, sacred fire, lotus urns
├── people.js       the drawn couple (seated, dancing, the dip), the car with the couple in it, the peacock. Only the car and the
│                   peacock are used now; the drawn couple was replaced by the pictures and is kept in case you want it back
├── scenes-art.js   drawn backdrops: the garden (Ganesha scene), the venue drive, the fireworks. The other drawn scenes are unused
├── script.js       the scenes (words + timing) and the player
└── assets/
    ├── audio/wedding-loop.mp3   the shared original music loop
    └── scenes/*.jpg             the couple's pictures: prologue, names, engage, mandap, haldi, sangeet, wedding
```

## How it plays

Each scene is its own page, played in the order of the reel: the couple on the swing, an ink blot that turns into
Ganesha, the names, the drive up to the venue, a golden disco ball that wipes into the Sangeet while the camera pulls
back, a burst of light and fireworks into the Wedding. Each picture drifts slowly in towards the couple.

| # | Scene | What you see |
| --- | --- | --- |
| – | Poster | The couple in red and gold on a flower swing, **Kirti & Dharmil**, *31 · 1 · 2 February 2027*. Tap **Open the invitation** (music starts) |
| 1 | Swing | The same picture, drifting slowly in towards the couple |
| 2 | Blessing | An ink blot becomes Ganesha, drawn stroke by stroke; **શ્રી ગણેશાય નમઃ** and *Shree Ganeshaya Namah* |
| 3 | The names | **Kirti Koyani** (D/o Mrs. Dimpalben & Kishorbhai Koyani) ties the knot with **Dharmil Jarsaniya** (S/o Mrs. Naynaben & Manojbhai Jarsaniya); the couple in peach and ivory, standing close and cheering with an arm raised each |
| 4 | Engagement | Sunday 31 January 2027. The couple in rose-pink and burgundy, the bride holding up her ring hand with the groom's arm round her. 6:00 PM Engagement Ceremony, 7:00 PM Dinner |
| 5 | The venue | The wedding car drives up to the venue: Jagani Patel Samaj, same venue for all functions, with **Open in Google Maps** |
| 6 | Mandap & Mamera | Monday 1 February 2027, at sunrise, the couple in orange and saffron standing in namaste in front of the mandap. 7:00 AM Mandap, 11:00 AM Mamera, 12:00 PM Lunch |
| 7 | Haldi | 1 February, the couple in yellow with flower jewellery, the bride dabbing haldi on the groom's cheek. 3:00 PM Haldi Ceremony |
| 8 | Sangeet | 1 February night, the couple dancing under disco balls, he twirls her, in emerald green and black. 6:00 PM Sangeet Ceremony, 7:00 PM Dinner |
| 9 | Wedding | Tuesday 2 February 2027, the couple in red and gold (Dharmil in a gold safa) hand in hand in flower garlands, her other arm waving, in front of the mandap and sacred fire, with fireworks. 12:00 PM Wedding Ceremony and Lunch |
| 10 | See you there | Countdown to the first function, RSVP **97243 67532** (Call / WhatsApp / Maps), and the hosts, Koyani Family & Jarsaniya Family. Stays here |

Scenes advance on their own (about 83 s before the last one); progress bars run along the top. **‹ ›** skip,
**❚❚** pauses, the arrow keys and the space bar work, and ↺ starts again. With `prefers-reduced-motion` the scenes
still advance but the movement inside them stops.

## The couple's pictures

`assets/scenes/<scene>.jpg` are 768 x 1360 (9:16) **cartoon illustrations** of Kirti and Dharmil, one per function, each in
its own outfits, setting, pose and reaction (swing, cheering, showing the ring, namaste, haldi dab, dancing twirl,
garland wave, like the poses in the reference reel), with calm sky above them for the words. They are hand-painted-style
cartoons, not photographs. They were made with the FLUX.2 Klein image-to-image model (Apify actor
`danitn11/flux2-klein-image-generator`): one clear photo of the couple is the base so the faces and hair carry over, a
painted cartoon picture is passed as the style reference, and a close-up of the two faces as a third reference. The
faces are therefore cartoon likenesses (moustache, hair, smiles, bindi), close but not exact. To make the words clear
the couple's heads, each cartoon was then shrunk and the model repainted the new sky and scenery around it (the
`names`, `engage`, `mandap`, `sangeet` and `wedding` pictures; `haldi` and `prologue` were shifted down 10-15% with a
mirrored strip of sky instead), and `mandap` and `wedding` have a stronger veil (`.veil--mandap`, `.veil--wedding` in
`styles.css`) because the flower arch sits behind their date. The `finale` scene reuses `wedding.jpg` under a stronger
veil. To change a look, generate a new cartoon the same way, save it as a 768 x 1360 JPEG over the file here and check
the words still clear the couple's heads.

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
