/* =============================================================================
   Drawn pictures for the photo slots on the celebrations and the venue.
   `FilmScenes.art(key)` returns an inline SVG (viewBox 400 x 400, sliced to fit its slot, so the
   subject is kept in the middle). Put a real photo in `data.js` (`photo` on a celebration or on the
   venue) and the photo is shown instead.

   keys: engagement, mandap, haldi, sangeet, wedding, venue
   ========================================================================== */

'use strict'

const FilmScenes = (() => {
  let uid = 0

  const marigold = (cx, cy, r, fill = '#f6a21a', ring = '#e07a0c') =>
    `<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="${ring}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.82}" fill="${fill}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${ring}" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="#fbd464"/></g>`

  const petal = (cx, cy, s, rot, fill) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${s}" ry="${s * 0.55}" fill="${fill}" transform="rotate(${rot} ${cx} ${cy})" opacity=".92"/>`

  const sparkle = (cx, cy, s, fill = '#fff3c4') =>
    `<path d="M${cx} ${cy - s}Q${cx + s * 0.12} ${cy - s * 0.12} ${cx + s} ${cy}Q${cx + s * 0.12} ${cy + s * 0.12} ${cx} ${cy + s}Q${cx - s * 0.12} ${cy + s * 0.12} ${cx - s} ${cy}Q${cx - s * 0.12} ${cy - s * 0.12} ${cx} ${cy - s}Z" fill="${fill}"/>`

  const bokeh = (n, colours, seed) => {
    let h = ''
    for (let i = 0; i < n; i++) {
      const a = Math.sin(seed * 31 + i * 12.9898) * 43758.5453
      const b = Math.sin(seed * 17 + i * 78.233) * 12345.678
      const x = (a - Math.floor(a)) * 400
      const y = (b - Math.floor(b)) * 400
      const r = 10 + ((a * 7) % 1 + 1) % 1 * 26
      h += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${colours[i % colours.length]}" opacity=".22"/>`
    }
    return h
  }

  const frame = (id, defs, body) =>
    `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" focusable="false"><defs>${defs.replace(/__/g, id)}</defs>${body.replace(/__/g, id)}</svg>`

  const scenes = {
    /* two gold rings, a ring box and rose petals on blush silk */
    engagement: () =>
      frame(
        `fs${++uid}`,
        `<radialGradient id="__bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#ffe9e4"/><stop offset=".6" stop-color="#f7c9c4"/><stop offset="1" stop-color="#d98d94"/></radialGradient>
         <linearGradient id="__g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#d9a640"/><stop offset="1" stop-color="#8f5f1b"/></linearGradient>
         <linearGradient id="__box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a1a30"/><stop offset="1" stop-color="#4a0d1c"/></linearGradient>
         <radialGradient id="__d" cx="40%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#d7ecff"/><stop offset="1" stop-color="#8fb4dc"/></radialGradient>`,
        `<rect width="400" height="400" fill="url(#__bg)"/>${bokeh(14, ['#fff', '#ffd9c9', '#ffc2cf'], 3)}
         <path d="M0 330C90 300 150 350 220 322S340 296 400 330V400H0Z" fill="#c2677a" opacity=".45"/>
         <path d="M0 360C100 335 170 378 250 352S350 336 400 356V400H0Z" fill="#a8465c" opacity=".55"/>
         <ellipse cx="200" cy="318" rx="108" ry="14" fill="#5a1024" opacity=".35"/>
         <rect x="104" y="238" width="192" height="76" rx="12" fill="url(#__box)"/>
         <path d="M104 262h192" stroke="#e7c36a" stroke-width="3"/>
         <path d="M104 238Q200 198 296 238L296 258Q200 222 104 258Z" fill="#5d1424"/>
         <path d="M104 238Q200 198 296 238" fill="none" stroke="#e7c36a" stroke-width="3"/>
         <g fill="none" stroke-linecap="round"><circle cx="168" cy="176" r="52" stroke="url(#__g)" stroke-width="13"/><circle cx="232" cy="176" r="52" stroke="url(#__g)" stroke-width="13"/><circle cx="168" cy="176" r="52" stroke="#fff6d2" stroke-width="2" opacity=".55" stroke-dasharray="3 14"/></g>
         <path d="M200 108l18 20-18 24-18-24z" fill="url(#__d)" stroke="#e6f1ff" stroke-width="1.5"/><path d="M182 128h36M200 108v44" stroke="#9cc0e6" stroke-width="1" opacity=".7"/>
         ${sparkle(284, 116, 14)}${sparkle(112, 130, 10)}${sparkle(322, 196, 8)}${sparkle(76, 214, 8)}
         ${petal(70, 300, 17, -30, '#e8607c')}${petal(330, 296, 17, 24, '#e8607c')}${petal(96, 350, 15, 50, '#f08aa0')}${petal(310, 352, 15, -44, '#f08aa0')}${petal(230, 360, 13, 10, '#ffb3c1')}`,
      ),

    /* a mandap pavilion with marigold garlands and a kalash */
    mandap: () =>
      frame(
        `fs${++uid}`,
        `<linearGradient id="__bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b0f24"/><stop offset=".55" stop-color="#8f2a2c"/><stop offset="1" stop-color="#d6a043"/></linearGradient>
         <linearGradient id="__g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6df98"/><stop offset=".4" stop-color="#d9a640"/><stop offset="1" stop-color="#8f5f1b"/></linearGradient>
         <radialGradient id="__glow" cx="50%" cy="58%" r="55%"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".85"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
         <linearGradient id="__cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3b278"/><stop offset=".5" stop-color="#c46a2c"/><stop offset="1" stop-color="#7d3a14"/></linearGradient>`,
        `<rect width="400" height="400" fill="url(#__bg)"/><circle cx="200" cy="232" r="180" fill="url(#__glow)"/>${bokeh(12, ['#ffe9a8', '#ffcf7a'], 5)}
         <rect x="0" y="332" width="400" height="68" fill="#f3e3c0"/><path d="M0 332H400" stroke="#d6b36a" stroke-width="2"/><rect x="150" y="332" width="100" height="68" fill="#a3303f"/>
         <rect x="104" y="108" width="14" height="224" fill="url(#__g)"/><rect x="282" y="108" width="14" height="224" fill="url(#__g)"/>
         <rect x="98" y="318" width="26" height="14" rx="3" fill="url(#__g)"/><rect x="276" y="318" width="26" height="14" rx="3" fill="url(#__g)"/>
         <path d="M84 112H316L292 86H108Z" fill="url(#__g)"/><path d="M108 86Q200 30 292 86Z" fill="#e8c36a"/><path d="M200 60v-22" stroke="#fff3c4" stroke-width="3"/><circle cx="200" cy="34" r="5" fill="#fff3c4"/>
         <path d="M104 118Q153 168 200 118Q247 168 296 118" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="2 9" stroke-linecap="round"/>
         <path d="M110 116Q154 148 196 118" fill="none" stroke="#f6a21a" stroke-width="9" stroke-dasharray="2 9" stroke-linecap="round"/><path d="M204 118Q246 148 290 116" fill="none" stroke="#f6a21a" stroke-width="9" stroke-dasharray="2 9" stroke-linecap="round"/>
         ${[150, 190, 230, 270].map((y) => marigold(111, y, 9)).join('')}${[150, 190, 230, 270].map((y) => marigold(289, y, 9)).join('')}
         <path d="M136 120v70M264 120v70" stroke="#fbe3a6" stroke-width="2" opacity=".5"/>
         <ellipse cx="200" cy="332" rx="46" ry="8" fill="#3a0a14" opacity=".35"/>
         <path d="M168 282q-6 36 12 46h40q18-10 12-46z" fill="url(#__cu)"/><path d="M164 282h72v-12q0-8-8-8h-56q-8 0-8 8z" fill="url(#__g)"/>
         <ellipse cx="200" cy="262" rx="26" ry="9" fill="#7a3a12"/><circle cx="200" cy="242" r="21" fill="#a8742f"/><path d="M188 232q12-14 24 0" fill="none" stroke="#7a4a14" stroke-width="2"/>
         <path d="M180 252q-26-14-30-34 22 4 30 34zM220 252q26-14 30-34-22 4-30 34zM200 250q-6-26 0-46 6 20 0 46z" fill="#3d7a4a"/>
         ${sparkle(150, 210, 9)}${sparkle(262, 220, 8)}`,
      ),

    /* a brass bowl of turmeric with marigolds and a mango leaf */
    haldi: () =>
      frame(
        `fs${++uid}`,
        `<radialGradient id="__bg" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#ffe56a"/><stop offset=".6" stop-color="#f6c52a"/><stop offset="1" stop-color="#d9962a"/></radialGradient>
         <linearGradient id="__br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#cf9a35"/><stop offset="1" stop-color="#7d5216"/></linearGradient>
         <radialGradient id="__pa" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#ffc21f"/><stop offset="1" stop-color="#d9830a"/></radialGradient>`,
        `<rect width="400" height="400" fill="url(#__bg)"/>${bokeh(12, ['#fff6b0', '#ffd24a', '#fff'], 8)}
         ${[[44, 70, 26], [352, 96, 22], [70, 330, 24], [338, 316, 28], [196, 36, 18], [30, 200, 17], [376, 210, 19]].map(([x, y, r]) => marigold(x, y, r)).join('')}
         <ellipse cx="200" cy="318" rx="120" ry="20" fill="#7a4a06" opacity=".3"/>
         <ellipse cx="200" cy="232" rx="128" ry="34" fill="url(#__br)"/><path d="M72 232Q84 318 200 322Q316 318 328 232Z" fill="url(#__br)"/><ellipse cx="200" cy="232" rx="112" ry="26" fill="#9a6410"/><ellipse cx="200" cy="226" rx="108" ry="22" fill="url(#__pa)"/>
         <ellipse cx="200" cy="222" rx="70" ry="11" fill="#ffd45a" opacity=".6"/>
         <path d="M96 262Q200 292 304 262" fill="none" stroke="#fff3c4" stroke-width="2.5" opacity=".6" stroke-dasharray="2 8" stroke-linecap="round"/>
         ${marigold(150, 206, 16)}${marigold(214, 196, 18, '#ff9a1a', '#d9620a')}${marigold(254, 214, 15)}
         <path d="M286 190q42-6 62 20-34 8-62-20z" fill="#3d7a4a"/><path d="M290 192q30 4 54 16" fill="none" stroke="#2a5a34" stroke-width="2"/><path d="M114 196q-40-8-60 14 32 10 60-14z" fill="#3d7a4a"/>
         <path d="M312 270q16-26 40-24-6 24-40 24z" fill="#5a9a62"/>
         ${sparkle(120, 140, 10, '#fffbe0')}${sparkle(300, 130, 8, '#fffbe0')}`,
      ),

    /* an evening of music: a dhol, string lights and notes */
    sangeet: () =>
      frame(
        `fs${++uid}`,
        `<linearGradient id="__bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20093f"/><stop offset=".6" stop-color="#5a1466"/><stop offset="1" stop-color="#b8326a"/></linearGradient>
         <linearGradient id="__dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3a14"/><stop offset=".5" stop-color="#d98a3c"/><stop offset="1" stop-color="#6a300e"/></linearGradient>
         <radialGradient id="__gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff0a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffc24a" stop-opacity="0"/></radialGradient>`,
        `<rect width="400" height="400" fill="url(#__bg)"/>
         <path d="M-10 70Q100 130 200 84T410 76" fill="none" stroke="#e9c77a" stroke-width="2"/><path d="M-10 118Q110 170 220 126T410 120" fill="none" stroke="#e9c77a" stroke-width="2" opacity=".7"/>
         ${[30, 80, 130, 182, 236, 290, 346].map((x, i) => `<circle cx="${x}" cy="${[96, 112, 100, 92, 104, 102, 94][i]}" r="22" fill="url(#__gl)"/><circle cx="${x}" cy="${[96, 112, 100, 92, 104, 102, 94][i]}" r="5" fill="#fff6c8"/>`).join('')}
         ${[40, 100, 150, 214, 262, 330].map((x, i) => `<circle cx="${x}" cy="${[150, 170, 140, 160, 146, 168][i]}" r="4" fill="#fff6c8" opacity=".8"/>`).join('')}
         <ellipse cx="200" cy="340" rx="120" ry="16" fill="#12031f" opacity=".5"/>
         <path d="M96 190Q96 296 112 316Q200 336 288 316Q304 296 304 190Q200 218 96 190Z" fill="url(#__dr)"/><ellipse cx="200" cy="190" rx="104" ry="26" fill="#f3d9a6"/><ellipse cx="200" cy="190" rx="92" ry="20" fill="#fff3d6"/>
         ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${112 + i * 25} 206L${124 + i * 25} 312M${124 + i * 25} 206L${112 + i * 25} 312" stroke="#f6e4ba" stroke-width="3" opacity=".7"/>`).join('')}
         <path d="M96 216Q200 244 304 216M100 290Q200 318 300 290" fill="none" stroke="#e9c77a" stroke-width="5"/>
         <path d="M96 190Q60 168 48 200" fill="none" stroke="#e9c77a" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="204" r="9" fill="#c0392b"/>
         <g fill="#ffe08a"><path d="M70 238v-34l24-6v34" stroke="#ffe08a" stroke-width="5" fill="none"/><ellipse cx="62" cy="240" rx="9" ry="7"/><ellipse cx="86" cy="234" rx="9" ry="7"/>
         <path d="M318 262v-30l20-5v30" stroke="#ffe08a" stroke-width="5" fill="none"/><ellipse cx="311" cy="264" rx="8" ry="6"/><ellipse cx="331" cy="259" rx="8" ry="6"/></g>
         ${sparkle(330, 190, 12)}${sparkle(66, 150, 9)}${sparkle(200, 156, 7)}`,
      ),

    /* varmala garlands, the sacred fire and rose petals */
    wedding: () =>
      frame(
        `fs${++uid}`,
        `<linearGradient id="__bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a0a1a"/><stop offset=".55" stop-color="#9c2a3e"/><stop offset="1" stop-color="#e0a850"/></linearGradient>
         <radialGradient id="__fi" cx="50%" cy="70%" r="55%"><stop offset="0" stop-color="#fff0a8" stop-opacity=".95"/><stop offset=".5" stop-color="#ff9a2a" stop-opacity=".45"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
         <linearGradient id="__g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6df98"/><stop offset=".5" stop-color="#d9a640"/><stop offset="1" stop-color="#8f5f1b"/></linearGradient>`,
        `<rect width="400" height="400" fill="url(#__bg)"/><circle cx="200" cy="280" r="190" fill="url(#__fi)"/>${bokeh(10, ['#ffe9a8', '#ffcf7a'], 11)}
         <path d="M70 70Q70 -10 200 -10T330 70" fill="none" stroke="#fff" stroke-width="14" stroke-dasharray="2 12" stroke-linecap="round" opacity=".0"/>
         <path d="M40 330V120Q40 20 200 20T360 120V330" fill="none" stroke="url(#__g)" stroke-width="10"/><path d="M58 330V124Q58 40 200 40T342 124V330" fill="none" stroke="#e9c77a" stroke-width="2" opacity=".7"/>
         <path d="M58 150Q58 52 200 52T342 150" fill="none" stroke="#f6a21a" stroke-width="12" stroke-dasharray="2 11" stroke-linecap="round"/><path d="M70 150Q70 66 200 66T330 150" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="2 11" stroke-linecap="round"/>
         <path d="M118 170Q200 290 282 170" fill="none" stroke="#fff" stroke-width="15" stroke-dasharray="2 14" stroke-linecap="round"/><path d="M118 170Q200 290 282 170" fill="none" stroke="#e8607c" stroke-width="15" stroke-dasharray="2 14" stroke-dashoffset="8" stroke-linecap="round"/>
         ${marigold(118, 170, 14, '#e8607c', '#b81e3e')}${marigold(282, 170, 14, '#e8607c', '#b81e3e')}
         <rect x="130" y="318" width="140" height="22" rx="5" fill="#5a1220"/><rect x="146" y="298" width="108" height="24" rx="5" fill="#7a1a30"/><path d="M146 298h108" stroke="#e7c36a" stroke-width="2"/>
         <path d="M170 298C166 270 190 262 190 236C200 252 206 262 200 276C212 262 218 250 214 226C236 248 246 276 232 298Z" fill="#ff8a1f"/><path d="M186 298C184 282 198 276 198 260C206 272 212 282 208 298Z" fill="#ffd24a"/><path d="M196 298C196 288 200 284 200 276C204 284 206 290 204 298Z" fill="#fff4b0"/>
         <path d="M160 330q-30-6-40 10 28 10 40-10zM240 330q30-6 40 10-28 10-40-10z" fill="#3d7a4a"/>
         ${petal(86, 280, 15, -30, '#e8607c')}${petal(316, 270, 15, 24, '#e8607c')}${petal(110, 350, 14, 50, '#f08aa0')}${petal(296, 354, 14, -44, '#f08aa0')}${petal(60, 220, 12, 20, '#ffb3c1')}${petal(344, 214, 12, -16, '#ffb3c1')}
         ${sparkle(200, 214, 10)}${sparkle(150, 250, 7)}${sparkle(252, 246, 7)}`,
      ),

    /* the hall at dusk */
    venue: () =>
      frame(
        `fs${++uid}`,
        `<linearGradient id="__sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5e"/><stop offset=".5" stop-color="#d98a7a"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>
         <linearGradient id="__wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2d6"/><stop offset="1" stop-color="#e8cf9e"/></linearGradient>
         <linearGradient id="__g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6df98"/><stop offset=".5" stop-color="#d9a640"/><stop offset="1" stop-color="#8f5f1b"/></linearGradient>
         <radialGradient id="__w" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff0a8"/><stop offset="1" stop-color="#ffb347"/></radialGradient>`,
        `<rect width="400" height="400" fill="url(#__sk)"/>
         ${[[40, 40], [110, 70], [320, 50], [360, 100], [250, 28], [60, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff6d8" opacity=".8"/>`).join('')}
         <circle cx="320" cy="150" r="30" fill="#ffe9b8" opacity=".9"/>
         <path d="M0 300Q100 270 200 292T400 286V400H0Z" fill="#4a6a3a"/>
         <rect x="70" y="190" width="260" height="130" fill="url(#__wl)"/><path d="M70 190H330" stroke="#d6b36a" stroke-width="3"/>
         <path d="M150 190V130Q150 100 200 76Q250 100 250 130V190Z" fill="url(#__wl)"/><path d="M200 76Q250 100 250 130" fill="none" stroke="#d6b36a" stroke-width="3"/><path d="M200 76Q150 100 150 130" fill="none" stroke="#d6b36a" stroke-width="3"/>
         <path d="M168 76Q200 24 232 76Z" fill="url(#__g)"/><path d="M200 26v-14" stroke="#e9c77a" stroke-width="3"/><circle cx="200" cy="10" r="4" fill="#e9c77a"/>
         <path d="M70 190Q70 160 104 150Q138 160 138 190Z" fill="url(#__g)"/><path d="M262 190Q262 160 296 150Q330 160 330 190Z" fill="url(#__g)"/>
         ${[96, 140, 260, 304].map((x) => `<path d="M${x - 14} 318V250Q${x - 14} 224 ${x} 224Q${x + 14} 224 ${x + 14} 250V318Z" fill="url(#__w)"/><path d="M${x} 224V318M${x - 14} 270H${x + 14}" stroke="#a8742f" stroke-width="2"/>`).join('')}
         <path d="M178 320V252Q178 222 200 222Q222 222 222 252V320Z" fill="#7a1a30"/><path d="M200 222V320" stroke="#e7c36a" stroke-width="2"/>
         <path d="M70 200Q120 224 170 200Q220 224 270 200Q300 214 330 200" fill="none" stroke="#f6a21a" stroke-width="7" stroke-dasharray="2 8" stroke-linecap="round"/>
         <rect x="0" y="320" width="400" height="80" fill="#2f4a2a"/><path d="M178 320L150 400H250L222 320Z" fill="#e8cf9e"/>
         ${[20, 60, 120, 280, 340, 380].map((x, i) => `<path d="M${x} 360q-12-14 0-30 12 16 0 30z" fill="${['#e8607c', '#f6a21a', '#fff'][i % 3]}"/>`).join('')}`,
      ),
  }

  return { art: (key) => (scenes[key] || scenes.engagement)() }
})()
