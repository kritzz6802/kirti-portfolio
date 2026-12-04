# Invitation gallery — `/invite/`

One page that links every Kirti & Dharmil invitation (nineteen designs). Each card shows the opening scene; on hover (desktop) it
crossfades to the finished card. Clicking a card opens that invitation.

| # | Design | Format | Route |
| --- | --- | --- | --- |
| 01 | The Autumn Engagement | Engagement film in peach, maple and gold: wax-sealed curtain, Ganesha in a leaf wreath, "Finally, the wait is over", clasped hands, Save the Date, the invitation under a palace arch, and the date/time/venue card with the couple twirling | `/invitation19/` |
| 02 | The Palace Garden | Gujarati + English film, a cartoon picture of the couple in their own outfits and a different pose for every function: swing, ink-blot Ganesha, engagement, drive, mandap, haldi, sangeet, wedding | `/invitation18/` |
| 03 | The Pop-up Words | 3D pop-up card of text panels | `/invitation17/` |
| 04 | The Wedding Book | 3D book you read page by page | `/invitation16/` |
| 05 | The Pop-up Card | 3D paper pop-up card | `/invitation14/` |
| 06 | The Acrylic Card | Luxury acrylic 3D card | `/invitation15/` |
| 07 | A Reel of Forever | Cinematic photo film | `/invitation13/` |
| 08 | Our Shaadi Story | Animated character film, a scene per function | `/invitation12/` |
| 09 | Now Playing | Vinyl album + turntable | `/invitation8/` |
| 10 | The Chat | Lock screen + live group chat | `/invitation9/` |
| 11 | Kai Po Che! | Uttarayan kite, day-to-night scroll | `/invitation10/` |
| 12 | Coming Soon | Bollywood premiere | `/invitation11/` |
| 13 | Written in the Stars | Tap-through stories | `/invitation6/` |
| 14 | The Pichwai Scroll | Unrolling scroll | `/invitation4/` |
| 15 | Our Little Scrapbook | Envelope + draggable cards (full page) | `/invitation7/` |
| 16 | L’Amour · The Wedding Issue | Magazine with page turns | `/invitation5/` |
| 17 | Emerald Peacock | Palace doors + scrolling card | `/invitation3/` |
| 18 | Ivory & Gold Royal | Palace doors + scrolling card | `/invitation2/` |
| 19 | Mediterranean Watercolour | Envelope + scrolling card | `/invitation/` |

- **Add or reorder designs:** edit the `INVITATIONS` list at the top of `script.js`.
- **Previews:** `previews/<route>-cover.jpg` and `previews/<route>-card.jpg` (540 x 960) are screenshots of each
  invitation. Retake them after a design changes, so the gallery matches.
- Links are relative (`../invitation6/`), so the gallery works on any host path.
