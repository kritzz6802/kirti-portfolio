/* =============================================================================
   People and small props, drawn as SVG (no images). Kirti and Dharmil appear in every
   scene, each time dressed and posed for that function:

     People.seated(pose)   the couple sitting side by side (swing, engagement, mandap, haldi)
     People.dancers()      the couple dancing with their arms up (names scene)
     People.dip()          the sangeet dance dip
     People.car()          the wedding car, seen from behind, with the couple in it
     People.peacock()      a peacock (garden and drive)
     People.defs()         gradients these pieces need (put once in the page)

   Every piece is drawn around its own origin, so the scene decides where it goes.
   ========================================================================== */

'use strict'

const People = (() => {
  const { rng, f } = Art
  const SKIN_BRIDE = '#efbf9c'
  const SKIN_GROOM = '#dba67c'
  const HAIR = '#22140f'

  function defs() {
    return `
      <linearGradient id="gMtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3e5f3"/><stop offset="1" stop-color="#a9c9e5"/></linearGradient>
      <linearGradient id="gMtnB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2eef8"/><stop offset="1" stop-color="#bdd7ec"/></linearGradient>
      <linearGradient id="gDome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8b98d"/><stop offset=".45" stop-color="#f7dcbc"/><stop offset="1" stop-color="#dba97c"/></linearGradient>
      <linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6ddd6"/><stop offset="1" stop-color="#6fb5b5"/></linearGradient>
      <linearGradient id="gPool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b5ea"/><stop offset="1" stop-color="#2f86cf"/></linearGradient>
      <linearGradient id="gGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc260"/><stop offset="1" stop-color="#4f9a3f"/></linearGradient>
      <linearGradient id="gGrassP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d68a"/><stop offset="1" stop-color="#78b868"/></linearGradient>
      <linearGradient id="gRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5a62"/><stop offset="1" stop-color="#2e2e34"/></linearGradient>
      <linearGradient id="gCar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2d3b0"/><stop offset=".5" stop-color="#f6ecd2"/><stop offset="1" stop-color="#d9c8a0"/></linearGradient>
      <linearGradient id="gTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a9099"/><stop offset="1" stop-color="#17646f"/></linearGradient>
      <linearGradient id="gGown" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe6a8"/><stop offset=".5" stop-color="#e9c46a"/><stop offset="1" stop-color="#c79a3a"/></linearGradient>
      <linearGradient id="gMarigold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb52e"/><stop offset="1" stop-color="#f27d12"/></linearGradient>
      <radialGradient id="gDisco" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f0c23c"/><stop offset="1" stop-color="#a87414"/></radialGradient>
      <radialGradient id="gSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <radialGradient id="gWarm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
      <pattern id="pDotsW" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff3d0"/><circle cx="6" cy="6" r="1" fill="#fff3d0"/></pattern>
      <pattern id="pDotsG" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#c8932f"/><circle cx="6" cy="6" r="1.1" fill="#c8932f"/></pattern>`
  }

  /* ---------------------------------------------------------------- a face (centre 0,0; about 25 wide) */
  function face({ x = 0, y = 0, s = 1, male = true, tilt = 0, glance = 0, laugh = false, extra = '', under = '' } = {}) {
    const skin = male ? SKIN_GROOM : SKIN_BRIDE
    const behind = male ? '' : `<path d="M-15.4 -3 C-20 -31 20 -31 15.4 -3 C18.5 14 17 32 12 46 L-12 46 C-17 32 -18.5 14 -15.4 -3Z" fill="${HAIR}"/>`
    const top = male
      ? `<path d="M-13.6 -4 C-16 -28 16 -28 13.6 -4 C10 -14 6 -11 0 -13.6 C-6 -11 -10 -14 -13.6 -4Z" fill="${HAIR}"/>`
      : `<path d="M-13.4 -3 C-15.5 -25 15.5 -25 13.4 -3 C10.4 -14 4 -16 0 -19.5 C-4 -16 -10.4 -14 -13.4 -3Z" fill="${HAIR}"/><path d="M0 -19.5 V-12.5" stroke="#b98d68" stroke-width=".8"/>`
    const mouth = laugh
      ? `<path d="M-5 7.4 Q0 15 5 7.4Z" fill="#7a1d1d"/><path d="M-3.6 8.2 Q0 9.6 3.6 8.2" stroke="#fff" stroke-width="1.1" fill="none"/>`
      : male
        ? `<path d="M-4.6 8.4 Q0 12 4.6 8.4" stroke="#8a3b2a" stroke-width="1.5" fill="none" stroke-linecap="round"/>`
        : `<path d="M-4.2 8.4 Q0 11.4 4.2 8.4 Q0 9.4 -4.2 8.4Z" fill="#b3122e" stroke="#b3122e" stroke-width="1.3" stroke-linejoin="round"/>`
    const gu = male ? `<path d="M-4.6 6.6 Q0 5 4.6 6.6" stroke="#3a2418" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".85"/>` : ''
    const fem = male
      ? ''
      : `<circle cx="0" cy="-10.4" r="1.5" fill="#c4182e"/><circle cx="-13.2" cy="4.4" r="1.9" fill="#e4b64f"/><circle cx="13.2" cy="4.4" r="1.9" fill="#e4b64f"/><path d="M-13.2 6 v4 M13.2 6 v4" stroke="#e4b64f" stroke-width="1.4"/>`
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${tilt}) scale(${s})">
      ${behind}${under}
      <ellipse cx="-12.6" cy="0" rx="2.4" ry="3.6" fill="${skin}"/><ellipse cx="12.6" cy="0" rx="2.4" ry="3.6" fill="${skin}"/>
      <ellipse cx="0" cy="0" rx="12.4" ry="14.4" fill="${skin}"/>
      ${top}
      <ellipse cx="${-5 + glance}" cy="-1" rx="1.5" ry="1.9" fill="#2b1a12"/><ellipse cx="${5 + glance}" cy="-1" rx="1.5" ry="1.9" fill="#2b1a12"/>
      <circle cx="${-4.5 + glance}" cy="-1.8" r=".55" fill="#fff"/><circle cx="${5.5 + glance}" cy="-1.8" r=".55" fill="#fff"/>
      <path d="M-8.4 -5.2 q3.4 -2.4 6.8 0 M1.6 -5.2 q3.4 -2.4 6.8 0" stroke="#2b1a12" stroke-width="1.15" fill="none" stroke-linecap="round"/>
      <path d="M0 .6 v4.4 q-1.6 1.2 -2.8 .6" stroke="#b27a52" stroke-width=".9" fill="none"/>
      ${gu}${mouth}
      <circle cx="-8.4" cy="4.4" r="2.5" fill="#e88a7a" opacity=".3"/><circle cx="8.4" cy="4.4" r="2.5" fill="#e88a7a" opacity=".3"/>
      ${fem}${extra}
    </g>`
  }

  // an arm as two strokes: sleeve to the elbow, skin from there, and a hand
  function arm(a, b, c, sleeve, skin, w = 8) {
    return `<path d="M${a} L${b}" stroke="${sleeve}" stroke-width="${w + 1.6}" stroke-linecap="round" fill="none"/>
      <path d="M${b} L${c}" stroke="${skin}" stroke-width="${w - 1.8}" stroke-linecap="round" fill="none"/>
      <circle cx="${c.split(' ')[0]}" cy="${c.split(' ')[1]}" r="${w * 0.5}" fill="${skin}"/>`
  }

  const turban = (x, y, s = 1, colour = '#c4182e') => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">
      <path d="M-14 -4 C-18 -24 -6 -34 6 -32 C18 -30 20 -14 14 -4 C8 -12 -6 -12 -14 -4Z" fill="${colour}"/>
      <path d="M-13 -8 C-6 -18 8 -22 17 -12 M-14 -14 C-4 -24 10 -26 16 -18" stroke="#00000033" stroke-width="1.4" fill="none"/>
      <path d="M-12 -12 C-4 -18 8 -20 15 -14" stroke="#e4b64f" stroke-width="2.2" fill="none"/>
      <circle cx="0" cy="-22" r="3.2" fill="#e4b64f"/><circle cx="0" cy="-22" r="1.3" fill="#e8579a"/></g>`

  /* ---------------------------------------------------------------- the couple, seated (origin: seat line, middle between them) */
  function seated({ pose = 'lap', bride = {}, groom = {}, turbanOn = false } = {}) {
    const b = { skirt: '#f4d36b', skirt2: '#e2b13f', choli: '#e9b53a', dup: '#f2a9bf', trim: '#c8932f', ...bride }
    const g = { kurta: '#f7f0da', jacket: '#f3c244', pants: '#f4efe0', ...groom }
    const bS = SKIN_BRIDE
    const gS = SKIN_GROOM

    // arm tracks per pose: [shoulder, elbow, hand] for bride (inner = towards him) and groom
    const poses = {
      lap: { bI: ['-22 -46', '-14 -26', '-30 -16'], bO: ['-48 -46', '-56 -26', '-40 -16'], gI: ['16 -46', '10 -24', '20 -8'], gO: ['52 -46', '58 -24', '48 -8'] },
      ring: { bI: ['-22 -46', '-12 -30', '4 -32'], bO: ['-48 -46', '-56 -26', '-40 -14'], gI: ['16 -46', '14 -34', '8 -32'], gO: ['52 -46', '58 -24', '48 -8'] },
      haldi: { bI: ['-22 -46', '-2 -42', '19 -66'], bO: ['-48 -46', '-56 -26', '-40 -14'], gI: ['16 -46', '10 -24', '22 -8'], gO: ['52 -46', '58 -24', '48 -8'] },
      namaste: { bI: ['-22 -46', '-26 -30', '-34 -36'], bO: ['-48 -46', '-42 -30', '-34 -36'], gI: ['16 -46', '24 -30', '34 -36'], gO: ['52 -46', '44 -30', '34 -36'] },
    }
    const p = poses[pose] || poses.lap
    const A = (t, sleeve, skin) => arm(t[0], t[1], t[2], sleeve, skin, 8)

    const skirt = `<path d="M-50 -24 C-58 6 -80 38 -82 64 L14 64 C12 38 -10 6 -18 -24Z" fill="${b.skirt}"/>
      <path d="M-50 -24 C-58 6 -80 38 -82 64 L14 64 C12 38 -10 6 -18 -24Z" fill="url(#pDotsG)" opacity=".5"/>
      <path d="M-82 64 L14 64 L12 56 L-80 56Z" fill="${b.skirt2}"/><path d="M-30 -24 L-34 64 M-40 -24 L-56 64 M-22 -24 L-10 64" stroke="#00000014" stroke-width="2"/>
      <path d="M-76 48 Q-34 56 8 48" stroke="${b.trim}" stroke-width="1.4" fill="none" stroke-dasharray="3 2"/>`
    const shoes = `<path d="M-2 62 H18 C20 66 18 70 8 70 C0 70 -2 66 -2 62Z" fill="#b8893f"/><path d="M34 62 H54 C56 66 54 70 44 70 C36 70 34 66 34 62Z" fill="#b8893f"/>`
    const pants = `<path d="M12 0 L56 0 L54 62 L36 62 L34 18 L32 62 L14 62Z" fill="${g.pants}" stroke="#d8cdb0" stroke-width=".8"/>`
    const kurta = `<path d="M13 -54 C24 -60 46 -60 55 -54 L60 8 L8 8Z" fill="${g.kurta}" stroke="#d6c9a6" stroke-width=".8"/>
      <path d="M13 -54 L10 -8 L24 -8 L34 -50 L44 -8 L58 -8 L55 -54 C46 -60 24 -60 13 -54Z" fill="${g.jacket}" opacity=".95"/>
      <path d="M34 -52 V8" stroke="#00000022" stroke-width="1"/>${[-40, -28, -16, -4].map((y) => `<circle cx="34" cy="${y}" r="1.7" fill="#c8932f"/>`).join('')}
      <path d="M24 -54 Q34 -44 44 -54" fill="#fff" opacity=".0"/>`
    const choli = `<path d="M-52 -54 C-44 -58 -24 -58 -16 -54 L-15 -24 L-53 -24Z" fill="${b.choli}"/>
      <path d="M-46 -57 Q-34 -46 -22 -57" stroke="#fff3cc" stroke-width="1.2" fill="none"/>
      <rect x="-53" y="-27" width="38" height="5" rx="1.6" fill="${b.trim}"/>
      <path d="M-52 -54 C-62 -30 -64 -4 -58 40 L-46 40 C-48 0 -44 -30 -36 -50Z" fill="${b.dup}" opacity=".78"/>
      <path d="M-16 -54 C-6 -40 -2 -10 -6 26 L-16 26 C-14 -6 -18 -32 -26 -50Z" fill="${b.dup}" opacity=".6"/>`
    const necks = `<rect x="-38" y="-62" width="8" height="12" fill="${bS}"/><rect x="30" y="-62" width="8" height="12" fill="${gS}"/>`
    const jewels = `<path d="M-44 -56 Q-34 -40 -24 -56" stroke="#e4b64f" stroke-width="2" fill="none"/><circle cx="-34" cy="-42" r="2.6" fill="#e8579a"/>`

    // the details that differ by pose
    let extraHands = ''
    if (pose === 'ring') extraHands = `<g class="ringglint"><circle cx="5" cy="-33" r="3.4" fill="none" stroke="#ffe08a" stroke-width="1.6"/><path d="M5 -40 v-5 M0 -37 l-4 -3 M10 -37 l4 -3" stroke="#fff3b0" stroke-width="1.2" stroke-linecap="round"/></g>`
    if (pose === 'haldi') extraHands = `<ellipse cx="25" cy="-72" rx="4.6" ry="3" fill="#f6b800" opacity=".95" transform="rotate(-24 25 -72)"/><circle cx="19" cy="-64" r="3" fill="#f6b800"/>`
    if (pose === 'namaste') extraHands = `<path d="M-34 -42 v8 M34 -42 v8" stroke="#fff" stroke-width="0"/>`

    const brideHead = face({ x: -34, y: -76, s: 1.04, male: false, tilt: pose === 'haldi' ? 4 : -2, glance: pose === 'haldi' ? 3 : 0 })
    const groomHead = face({ x: 34, y: -76, s: 1.04, male: true, tilt: pose === 'haldi' ? -5 : 2, laugh: pose === 'haldi', glance: pose === 'haldi' ? -3 : 0 })
    const cap = turbanOn ? turban(34, -76, 1.06, g.turban || '#c4182e') : ''

    return `<g class="pair">
      ${pants}${shoes}${skirt}${kurta}
      ${A(p.gO, g.jacket, gS)}${A(p.gI, g.jacket, gS)}
      ${choli}${necks}${jewels}
      ${A(p.bO, b.choli, bS)}${A(p.bI, b.choli, bS)}
      ${extraHands}
      ${brideHead}${groomHead}${cap}
    </g>`
  }

  /* ---------------------------------------------------------------- the couple dancing with their arms up (origin: feet, between them) */
  function dancers() {
    const gS = SKIN_GROOM
    const bS = SKIN_BRIDE
    const navy = '#1d2542'
    const dots = `<path d="M-2 -66 C-14 -30 -32 -6 -42 2 L66 2 C56 -6 40 -30 30 -66Z" fill="url(#gTeal)"/>
      <path d="M-2 -66 C-14 -30 -32 -6 -42 2 L66 2 C56 -6 40 -30 30 -66Z" fill="url(#pDotsW)" opacity=".55"/>
      <path d="M-42 2 L66 2 L64 -6 L-39 -6Z" fill="#e4b64f"/><path d="M-40 -2 H65" stroke="#fff3cc" stroke-width="1" stroke-dasharray="3 2"/>
      <path d="M6 -66 L-10 -2 M14 -66 L14 -2 M22 -66 L38 -2" stroke="#00000018" stroke-width="2"/>`
    return `<g class="dancers">
      <!-- dupatta streaming from her raised hand -->
      <g class="dupatta"><path d="M50 -166 C84 -174 108 -150 100 -112 C98 -134 80 -148 52 -150Z" fill="#d63c78"/><path d="M52 -166 C74 -160 92 -140 92 -104 C86 -128 72 -142 50 -148Z" fill="#ee6c9c" opacity=".8"/>
      <path d="M26 -112 C60 -118 88 -92 92 -52 C82 -86 56 -106 26 -104Z" fill="#d63c78" opacity=".85"/></g>
      <!-- groom -->
      <path d="M-50 -72 L-20 -72 L-18 -2 L-31 -2 L-34 -42 L-37 -2 L-50 -2Z" fill="${navy}"/><path d="M-52 0 H-31 C-30 5 -34 7 -44 7 C-50 6 -52 4 -52 0Z M-37 0 H-16 C-15 5 -19 7 -29 7 C-35 6 -37 4 -37 0Z" fill="#14161f"/>
      ${arm('-52 -122', '-64 -140', '-68 -170', navy, gS, 9)}
      <path d="M-54 -130 C-58 -110 -56 -90 -54 -70 L-14 -70 C-12 -90 -12 -110 -16 -130 C-26 -138 -44 -138 -54 -130Z" fill="${navy}"/>
      <path d="M-42 -134 L-34 -104 L-26 -134Z" fill="#f6f1e6"/><path d="M-34 -128 l-3 8 l3 14 l3 -14z" fill="#b3122e"/>
      ${arm('-17 -122', '-2 -108', '16 -102', navy, gS, 9)}
      <rect x="-38" y="-142" width="8" height="10" fill="${gS}"/>
      ${face({ x: -34, y: -154, s: 1.06, male: true, tilt: -4, laugh: true })}
      <!-- bride -->
      ${dots}
      <path d="M-4 -120 C2 -124 22 -124 30 -120 L28 -66 L-2 -66Z" fill="#b9c560"/><path d="M-1 -121 Q13 -108 27 -121" stroke="#fff3cc" stroke-width="1.2" fill="none"/>
      <path d="M-2 -70 H28 V-62 H-2Z" fill="#e4b64f"/>
      ${arm('27 -116', '44 -138', '52 -166', '#b9c560', bS, 8)}
      ${arm('-3 -116', '-14 -100', '-18 -108', '#b9c560', bS, 8)}
      <rect x="9" y="-132" width="8" height="12" fill="${bS}"/>
      <path d="M-4 -120 Q13 -100 30 -120" stroke="#e4b64f" stroke-width="2" fill="none"/>
      ${face({ x: 13, y: -146, s: 1.06, male: false, tilt: 5, laugh: true })}
      <circle cx="53" cy="-168" r="4" fill="${bS}"/>
      <circle class="bangle" cx="50" cy="-163" r="2.6" fill="none" stroke="#e8579a" stroke-width="1.6"/>
    </g>`
  }

  /* ---------------------------------------------------------------- the sangeet dip (origin: floor between their feet) */
  function dip() {
    const gS = SKIN_GROOM
    const bS = SKIN_BRIDE
    const tux = '#15161c'
    const gold = '#e9c46a'
    return `<g class="dip">
      <!-- her, leaned back into his arm (drawn upright, then tipped) -->
      <g transform="rotate(-36)">
        <path d="M-4 -66 C-18 -32 -42 -8 -56 2 L58 2 C44 -8 22 -32 10 -66Z" fill="url(#gGown)"/>
        <path d="M-4 -66 C-18 -32 -42 -8 -56 2 L58 2 C44 -8 22 -32 10 -66Z" fill="url(#pDotsW)" opacity=".55"/>
        <path d="M0 -62 C-8 -34 -24 -12 -36 0 M8 -62 C10 -34 20 -14 30 0" stroke="#fff3c0" stroke-width="1.2" fill="none" opacity=".7"/>
        <path d="M-9 -124 C-2 -128 16 -128 23 -124 L21 -66 L-7 -66Z" fill="url(#gGown)"/><path d="M-6 -122 Q7 -108 20 -122" stroke="#fff3cc" stroke-width="1.4" fill="none"/>
        ${arm('-9 -118', '-24 -126', '-32 -148', gold, bS, 8)}
        ${arm('21 -118', '34 -106', '42 -118', gold, bS, 8)}
        <rect x="3" y="-136" width="8" height="12" fill="${bS}"/>
        ${face({ x: 7, y: -146, s: 1.06, male: false, tilt: 4, laugh: true })}
      </g>
      <!-- him, legs apart, one arm round her back, the other thrown out -->
      <path d="M8 -78 L40 -78 L54 -2 L40 -2 L26 -50 L16 -2 L2 -2Z" fill="${tux}"/><path d="M0 0 H20 C21 5 17 7 7 7 C1 6 0 3 0 0Z M38 0 H58 C59 5 55 7 45 7 C39 6 38 3 38 0Z" fill="#0b0c10"/>
      ${arm('40 -132', '58 -148', '68 -174', tux, gS, 9)}
      <path d="M6 -138 C-2 -120 0 -98 6 -78 L42 -78 C46 -98 46 -120 40 -138 C30 -146 16 -146 6 -138Z" fill="${tux}"/>
      <path d="M16 -140 L24 -108 L32 -140Z" fill="#f6f1e6"/><path d="M24 -134 l-3 8 l3 14 l3 -14z" fill="#8f1d2c"/>
      ${arm('8 -130', '-12 -102', '-34 -60', tux, gS, 9)}
      <rect x="20" y="-152" width="8" height="12" fill="${gS}"/>
      ${face({ x: 24, y: -164, s: 1.08, male: true, tilt: -14, laugh: true })}
    </g>`
  }

  /* ---------------------------------------------------------------- the car from behind, with the couple (origin: ground, centre) */
  function car() {
    const wheel = (x) => `<g transform="translate(${x} -12)"><ellipse rx="9" ry="12" fill="#1c1c22"/><ellipse rx="4" ry="7" fill="#9a9aa3"/></g>`
    const blossoms = (x, y, n, seed) => {
      const r = rng(seed)
      return Array.from({ length: n }, () => {
        const bx = x + (r() - 0.5) * 30
        const by = y + (r() - 0.5) * 22
        return `<circle cx="${f(bx)}" cy="${f(by)}" r="${f(3 + r() * 2.6)}" fill="#fffdf6"/><circle cx="${f(bx)}" cy="${f(by)}" r="1.2" fill="#f2c14e"/>`
      }).join('')
    }
    return `<g class="car">
      ${wheel(-62)}${wheel(62)}
      <!-- the couple -->
      <g class="car__pass">
        <path d="M-34 -66 C-34 -90 -6 -90 -6 -66Z" fill="#161616"/>
        <path d="M-36 -96 C-36 -108 -4 -108 -4 -96 L-6 -66 L-34 -66Z" fill="#171717"/>
        <ellipse cx="-20" cy="-110" rx="10" ry="11" fill="${HAIR}"/><path d="M-20 -108 m-12 2 C-34 -126 -6 -126 -8 -106 C-14 -114 -26 -114 -32 -106Z" fill="#c4182e"/>
        <path d="M-31 -112 C-24 -124 -12 -124 -8 -114" stroke="#e4b64f" stroke-width="2" fill="none"/><circle cx="-20" cy="-124" r="3" fill="#e4b64f"/><path d="M-20 -126 C-18 -134 -12 -136 -14 -128" stroke="#e4b64f" stroke-width="1.6" fill="none"/>
        <path d="M6 -66 C6 -92 38 -92 38 -66Z" fill="#a9132b"/>
        <path d="M4 -96 C4 -110 40 -110 40 -96 L38 -66 L6 -66Z" fill="#b3122e"/><path d="M6 -90 H38" stroke="#e4b64f" stroke-width="2"/>
        <ellipse cx="22" cy="-110" rx="10" ry="11" fill="${HAIR}"/>
        <path d="M6 -108 C4 -128 40 -128 38 -108 C36 -90 36 -84 34 -76 L10 -76 C8 -84 8 -90 6 -108Z" fill="#c4182e" opacity=".92" stroke="#e4b64f" stroke-width="1"/>
        <path d="M22 -104 C24 -92 24 -84 22 -76" stroke="${HAIR}" stroke-width="5" stroke-linecap="round" fill="none"/>
      </g>
      <!-- car body -->
      <path d="M-72 -6 L-72 -44 C-72 -58 -62 -66 -48 -66 L48 -66 C62 -66 72 -58 72 -44 L72 -6Z" fill="url(#gCar)" stroke="#bda97f" stroke-width="1"/>
      <path d="M-72 -44 H72" stroke="#bda97f" stroke-width="1.2"/>
      <path d="M-52 -66 C-52 -76 -34 -78 -26 -66" fill="#2a1d14" opacity=".0"/>
      <circle cx="0" cy="-38" r="21" fill="#26262c"/><circle cx="0" cy="-38" r="15" fill="#e8dfc6"/><circle cx="0" cy="-38" r="6" fill="#bdb28f"/>
      <path d="M0 -53 V-23 M-15 -38 H15 M-10 -48 L10 -28 M10 -48 L-10 -28" stroke="#bdb28f" stroke-width="1.4"/>
      <rect x="-26" y="-18" width="52" height="12" rx="2" fill="#f7f0d8" stroke="#bda97f" stroke-width=".8"/><rect x="-22" y="-15" width="44" height="6" rx="1" fill="#e6dcc0"/>
      <circle cx="-58" cy="-30" r="4.4" fill="#d33a3a"/><circle cx="58" cy="-30" r="4.4" fill="#d33a3a"/>
      <path d="M-72 -6 H72 V0 H-72Z" fill="#a89a74"/>
      ${blossoms(50, -44, 14, 4)}${blossoms(-46, -12, 12, 9)}${blossoms(0, -66, 9, 13)}
      <path d="M-68 -50 C-52 -56 -36 -60 -20 -60" stroke="#3f8a4b" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`
  }

  /* ---------------------------------------------------------------- a peacock (origin: feet; faces left, tail trails right) */
  function peacock(seed = 4) {
    const r = rng(seed)
    let tail = ''
    for (let i = 0; i < 11; i++) {
      const ang = (-10 + i * 11) * (Math.PI / 180)
      const len = 74 + r() * 26
      const ex = Math.cos(ang) * len + 8
      const ey = -22 + Math.sin(ang) * len * 0.9
      const cx = ex * 0.55
      const cy = -34 + Math.sin(ang) * len * 0.2
      tail += `<path d="M6 -24 Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}" stroke="${['#2f8f6a', '#2a7f5e', '#3aa27a'][i % 3]}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <ellipse cx="${f(ex)}" cy="${f(ey)}" rx="4.6" ry="6.2" fill="#2d70b4" transform="rotate(${f((ang * 180) / Math.PI + 90)} ${f(ex)} ${f(ey)})"/>
        <ellipse cx="${f(ex)}" cy="${f(ey)}" rx="2.8" ry="4" fill="#e9c24a" transform="rotate(${f((ang * 180) / Math.PI + 90)} ${f(ex)} ${f(ey)})"/>
        <ellipse cx="${f(ex)}" cy="${f(ey)}" rx="1.3" ry="2" fill="#1c8a5a" transform="rotate(${f((ang * 180) / Math.PI + 90)} ${f(ex)} ${f(ey)})"/>`
    }
    return `<g class="peacock">
      ${tail}
      <path d="M-4 -30 C-16 -44 -10 -66 -2 -84" stroke="#1f6f9a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="6" cy="-30" rx="15" ry="20" fill="#1f78a6" transform="rotate(-26 6 -30)"/><ellipse cx="2" cy="-32" rx="9" ry="14" fill="#2f9ad0" transform="rotate(-26 2 -32)"/>
      <circle cx="-3" cy="-88" r="5.6" fill="#1f6f9a"/><path d="M-8 -88 l-7 3 l7 1Z" fill="#e0a52c"/><circle cx="-4" cy="-89" r="1.2" fill="#fff"/>
      <path d="M-3 -93 l-3 -9 M0 -93 l1 -10 M3 -92 l4 -8" stroke="#2a8a6a" stroke-width="1.2"/><circle cx="-6" cy="-103" r="1.6" fill="#2a8a6a"/><circle cx="1" cy="-104" r="1.6" fill="#2a8a6a"/><circle cx="7" cy="-101" r="1.6" fill="#2a8a6a"/>
      <path d="M2 -12 V0 M10 -12 V0" stroke="#7a5a3a" stroke-width="2"/>
    </g>`
  }

  return { defs, face, arm, seated, dancers, dip, car, peacock, turban }
})()
