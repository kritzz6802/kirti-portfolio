# Film invitation kit — `/invitation20/` to `/invitation23/`

Four wedding invitations for Kirti & Dharmil that share one page kit and differ in the opening film and the look of the page.
Each one is modelled on a "film" invitation template: how it opens (colours, light, timing), how its page is laid out
(sections, spacing, type, countdown shape, how the celebrations are shown) and what is in it. Every drawing, animation and line
of code here is original: none of the template site's videos, pictures or code are used, so it matches the template
closely but is not a pixel copy (see "How closely it matches" below).

| Route | Design | The opening film (length) | Celebrations shown as | Extras in the page |
| --- | --- | --- | --- | --- |
| `/invitation20/` | Swarna Mahal | Gold palace doors swing open; the camera glides down a chandelier-lit aisle to the mandap (7.94 s) | Full-width panels | Light the diyas, families behind palace windows, the shagun box |
| `/invitation21/` | Hans Mahal | A copper-rose envelope breaks its blush wax seal; golden light bursts out; a lake palace with two swans appears (7.94 s) | Zig-zag rows | Bloom the lotuses, families behind windows, a love letter |
| `/invitation22/` | Vivah Patra | An ivory lace envelope unfolds on four sides into a painted garden; the couple walk to a floral mandap (7.0 s) | Tilted polaroids | — |
| `/invitation23/` | Mehroon Lifafa | A maroon velvet envelope; its gold seal cracks, light climbs to the top, an off-white gold-foil card rises with the names (7.94 s) | Parchment scrolls | — |

```
film-kit/
├── data.js      the wedding details: names, parents, venue, every function and time, RSVP number (edit this one file)
├── scenes.js    drawn pictures (engagement, mandap, haldi, sangeet, wedding, venue) shown wherever no `photo` is given
├── kit.js       builds the page from data.js and runs the opening film, scratch card, countdown, calendar, RSVP, petals
├── kit.css      the page's look; each invitation sets its palette, countdown shape and ornament on body.theme-…
└── audio/wedding-loop.mp3   the shared original music loop
invitationNN/
├── index.html   loads the fonts, kit.css, opener.css, data.js, kit.js, opener.js
├── opener.js    the opening film's drawing (an SVG/HTML scene inside a 360 x 640 box) and its length (`ms`), then starts the kit
└── opener.css   the film's timeline (animation delays and durations)
```

## How a visit goes

1. **Cover.** The closed doors / envelope, "The wedding invitation of Kirti & Dharmil" and **Tap to open**. The tap starts the
   music and the film (7.0 to 7.94 seconds; a **Skip** button appears after 1.5 s). Scrolling is locked until the film ends.
2. **The names.** *Shubh Vivah*, Kirti (D/o Mrs. Dimpalben & Kishorbhai Koyani) & Dharmil (S/o Mrs. Naynaben & Manojbhai
   Jarsaniya), the wedding date and the venue. The music button is top right.
3. **The page.** Blessing and invitation wording; **Save the date** (scratch the gold card; with a keyboard, focus it and press Enter);
   *(Swarna / Hans)* light the diyas or bloom the lotuses; a live **countdown** to 12:00 on 2 February 2027 (India time) and
   **Add to calendar** (one `.ics` file with every function); **the families**; **day by day** (the times of all three
   days); **the celebrations** (Engagement, Mandap & Mamera, Haldi, Sangeet, Wedding, each with Directions);
   **the venue** (Jagani Patel Samaj, Get directions); *(Swarna / Hans)* the shagun box or love letter;
   **RSVP** (name, accept or decline, number of people and children, which events, a note; **Send reply on WhatsApp**
   opens a ready-written message to 97243 67532); Call and WhatsApp buttons; **Shower your blessings** (tap for petals).

`prefers-reduced-motion` skips the film's movement; the page still works.

## What was left out of the template, and why

- **Guest wishes and guest photos.** They need a server to store them; this site is static.
- **"Order of the day" for one day, dress code, "Good to know" cards** (gifts, stay and travel). The details have not been
  given yet, so none were invented and the sections stay out. To add them, fill `orderOfDay`, `dressCode` and `goodToKnow`
  in `data.js` (the shape of each is in the comments there); the sections appear on their own. `contactName` and
  `rsvp.replyBy` work the same way.
- **The templates' photos.** Each celebration, and the venue, shows a drawn picture (`scenes.js`). Put a real photo in that
  entry's `photo` field in `data.js` (a path such as `../film-kit/photos/haldi.jpg`) and it replaces the drawing.
- **Parents' blessing wording** (`message`, `note` in `data.js`) is the templates' generic wording. Edit it if the families
  would like to say it differently. The Gujarati blessing line (શ્રી ગણેશાય નમઃ) was written by me, not a native speaker.

## Edit

- Names, parents, dates, times, venue, RSVP: `data.js`. Times are on a 24-hour clock; the countdown, the calendar file and
  the "India time" all use `utcOffset`.
- A film's look: its `opener.js` (colours and shapes) and `opener.css` (timing). The film's drawing sits in a 9:16 box that
  always covers the screen, so keep anything important inside the middle 280 of its 360 units, or phones that are taller than
  9:16 crop it. The names are placed on the visible screen (never above its top edge), and on `/invitation23/` they scale with
  the card they sit on.
- Music: `data.js` → `music.src`.
- The gallery at `/invite/` lists these four first (`invite/script.js`, thumbnails in `invite/previews/`).

## How closely it matches the templates

The templates were measured, not copied: section heights and positions, fonts, sizes, colours and spacing of the page, and
for each opening film the average colour of 9 x 16 blocks of the frame over time. The kit's palettes, shapes and the films'
colour, light and timing were tuned until they came close. Distance from the template's film (mean difference across frames,
lower is closer), before and after tuning: Swarna 50 → 34, Hans 73 → 27, Vivah 38 → 24, Mehroon 52 → 34. What differs is what
cannot be matched without using the template's own video and pictures: the exact painted scenes, faces and small details.
