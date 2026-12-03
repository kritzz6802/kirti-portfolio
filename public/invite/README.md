# Invitation gallery — `/invite/`

One page that links every Kirti & Dharmil invitation (eighteen designs). Each card shows the opening scene; on hover (desktop) it
crossfades to the finished card. Clicking a card opens that invitation.

| # | Design | Format | Route |
| --- | --- | --- | --- |
| 01 | The Palace Garden | Gujarati + English film, a cartoon picture of the couple in their own outfits and a different pose for every function: swing, ink-blot Ganesha, engagement, drive, mandap, haldi, sangeet, wedding | `/invitation18/` |
| 02 | The Pop-up Words | 3D pop-up card of text panels | `/invitation17/` |
| 03 | The Wedding Book | 3D book you read page by page | `/invitation16/` |
| 04 | The Pop-up Card | 3D paper pop-up card | `/invitation14/` |
| 05 | The Acrylic Card | Luxury acrylic 3D card | `/invitation15/` |
| 06 | A Reel of Forever | Cinematic photo film | `/invitation13/` |
| 07 | Our Shaadi Story | Animated character film, a scene per function | `/invitation12/` |
| 08 | Now Playing | Vinyl album + turntable | `/invitation8/` |
| 09 | The Chat | Lock screen + live group chat | `/invitation9/` |
| 10 | Kai Po Che! | Uttarayan kite, day-to-night scroll | `/invitation10/` |
| 11 | Coming Soon | Bollywood premiere | `/invitation11/` |
| 12 | Written in the Stars | Tap-through stories | `/invitation6/` |
| 13 | The Pichwai Scroll | Unrolling scroll | `/invitation4/` |
| 14 | Our Little Scrapbook | Envelope + draggable cards (full page) | `/invitation7/` |
| 15 | L’Amour · The Wedding Issue | Magazine with page turns | `/invitation5/` |
| 16 | Emerald Peacock | Palace doors + scrolling card | `/invitation3/` |
| 17 | Ivory & Gold Royal | Palace doors + scrolling card | `/invitation2/` |
| 18 | Mediterranean Watercolour | Envelope + scrolling card | `/invitation/` |

- **Add or reorder designs:** edit the `INVITATIONS` list at the top of `script.js`.
- **Previews:** `previews/<route>-cover.jpg` and `previews/<route>-card.jpg` (540 x 960) are screenshots of each
  invitation. Retake them after a design changes, so the gallery matches.
- Links are relative (`../invitation6/`), so the gallery works on any host path.
