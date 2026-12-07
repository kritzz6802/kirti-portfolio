# Invitation gallery — `/invite/`

One page that links every Kirti & Dharmil invitation (twenty-three designs). Each card shows the opening scene; on hover (desktop) it
crossfades to the finished card. Clicking a card opens that invitation.

| # | Design | Format | Route |
| --- | --- | --- | --- |
| 01 | The Swarna Mahal | Film invitation: gold embossed palace doors swing open, the camera glides down a chandelier-lit aisle of white roses to the mandap; scrolling invitation with scratch-to-reveal date, diyas, palace-window families, shagun box and WhatsApp RSVP | `/invitation20/` |
| 02 | The Hans Mahal | Film invitation: chocolate envelope with copper roses and a blush seal, a golden burst, a lake palace with two swans; scrolling invitation with lotuses and a love letter | `/invitation21/` |
| 03 | The Vivah Patra | Film invitation: ivory lace envelope unfolds into a painted garden, the couple walk hand in hand to a floral mandap; scrolling invitation | `/invitation22/` |
| 04 | The Mehroon Lifafa | Film invitation: maroon velvet envelope, cracking gold seal, an ivory gold-foil card rises with the names; scrolling invitation | `/invitation23/` |
| 05 | The Autumn Engagement | Engagement film in peach, maple and gold: wax-sealed curtain, Ganesha in a leaf wreath, "Finally, the wait is over", clasped hands, Save the Date, the invitation under a palace arch, and the date/time/venue card with the couple twirling | `/invitation19/` |
| 06 | The Palace Garden | Gujarati + English film, a cartoon picture of the couple in their own outfits and a different pose for every function: swing, ink-blot Ganesha, engagement, drive, mandap, haldi, sangeet, wedding | `/invitation18/` |
| 07 | The Pop-up Words | 3D pop-up card of text panels | `/invitation17/` |
| 08 | The Wedding Book | 3D book you read page by page | `/invitation16/` |
| 09 | The Pop-up Card | 3D paper pop-up card | `/invitation14/` |
| 10 | The Acrylic Card | Luxury acrylic 3D card | `/invitation15/` |
| 11 | A Reel of Forever | Cinematic photo film | `/invitation13/` |
| 12 | Our Shaadi Story | Animated character film, a scene per function | `/invitation12/` |
| 13 | Now Playing | Vinyl album + turntable | `/invitation8/` |
| 14 | The Chat | Lock screen + live group chat | `/invitation9/` |
| 15 | Kai Po Che! | Uttarayan kite, day-to-night scroll | `/invitation10/` |
| 16 | Coming Soon | Bollywood premiere | `/invitation11/` |
| 17 | Written in the Stars | Tap-through stories | `/invitation6/` |
| 18 | The Pichwai Scroll | Unrolling scroll | `/invitation4/` |
| 19 | Our Little Scrapbook | Envelope + draggable cards (full page) | `/invitation7/` |
| 20 | L’Amour · The Wedding Issue | Magazine with page turns | `/invitation5/` |
| 21 | Emerald Peacock | Palace doors + scrolling card | `/invitation3/` |
| 22 | Ivory & Gold Royal | Palace doors + scrolling card | `/invitation2/` |
| 23 | Mediterranean Watercolour | Envelope + scrolling card | `/invitation/` |

- **Add or reorder designs:** edit the `INVITATIONS` list at the top of `script.js`.
- **Previews:** `previews/<route>-cover.jpg` and `previews/<route>-card.jpg` (540 x 960) are screenshots of each
  invitation. Retake them after a design changes, so the gallery matches.
- Links are relative (`../invitation6/`), so the gallery works on any host path.
