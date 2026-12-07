/* =============================================================================
   Swarna Mahal: gold embossed palace doors swing open, and the camera glides down
   a chandelier-lit marble aisle of white roses to the mandap.
   Drawn in a 360 x 640 box (see .op-box in film-kit/kit.css). The hall is built in
   one-point perspective; its layers (pillars, chandeliers, roses, floor) each scale
   by the amount their distance from the camera would give, so the dolly looks real.
   Timings are in opener.css and in the DOLLY block below.
   ========================================================================== */

'use strict'

const FilmOpener = (() => {
  /* ---- perspective ---------------------------------------------------- */
  const VPX = 180 // vanishing point
  const VPY = 318
  const F = 300 // focal length
  const FLOOR = 1.0 // floor is this far below the eye (world units)
  const CEIL = -1.9
  const WALL = 1.55
  const px = (x, z) => +(VPX + (x * F) / z).toFixed(1)
  const py = (y, z) => +(VPY + (y * F) / z).toFixed(1)

  /* ---- the dolly: the camera moves D units along the aisle ------------ */
  const DOLLY = { D: 5.0, delay: 2.2, dur: 5.2 }
  const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)
  const origin = `${(VPX / 360) * 100}% ${(VPY / 640) * 100}%`

  let css = ''
  const layers = []
  /* z = distance of the layer from the camera; k = fixed end scale for layers that span the whole hall */
  const layer = (name, z, k, body) => {
    const id = `swl-${name}`
    let kf = ''
    for (let i = 0; i <= 10; i++) {
      const p = i / 10
      const e = ease(p)
      let s
      let o = 1
      if (k) s = 1 + (k - 1) * e
      else {
        const d = z - DOLLY.D * e
        s = Math.min(z / Math.max(d, 0.35), 9)
        if (d < 1.3) o = Math.max(0, (d - 0.5) / 0.8)
      }
      kf += `${i * 10}%{transform:scale(${s.toFixed(3)});opacity:${o.toFixed(2)}}`
    }
    css += `@keyframes ${id}{${kf}}.is-playing .${id}{animation:${id} ${DOLLY.dur}s linear ${DOLLY.delay}s both}`
    layers.push(`<svg class="fill swl ${id}" viewBox="0 0 360 640" style="transform-origin:${origin}" aria-hidden="true">${body}</svg>`)
  }

  const defs = `<defs>
    <linearGradient id="sw-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3c47e"/><stop offset=".3" stop-color="#c0903a"/><stop offset=".55" stop-color="#dcb868"/><stop offset="1" stop-color="#8f6420"/></linearGradient>
    <linearGradient id="sw-goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8cf8c"/><stop offset=".5" stop-color="#bf9136"/><stop offset="1" stop-color="#7d5518"/></linearGradient>
    <linearGradient id="sw-col" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a98a5e"/><stop offset=".45" stop-color="#d2b78a"/><stop offset="1" stop-color="#9c7f55"/></linearGradient>
    <radialGradient id="sw-rose" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fbf1e6"/><stop offset="1" stop-color="#e9cdbd"/></radialGradient>
    <radialGradient id="sw-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc760" stop-opacity=".4"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <linearGradient id="sw-floor" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#a68861"/><stop offset=".55" stop-color="#b99b72"/><stop offset="1" stop-color="#c8ab80"/></linearGradient>
    <linearGradient id="sw-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a3c"/><stop offset="1" stop-color="#a98460"/></linearGradient>
    <linearGradient id="sw-wallL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8c6f4a"/><stop offset="1" stop-color="#bfa078"/></linearGradient>
    <linearGradient id="sw-wallR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#8c6f4a"/><stop offset="1" stop-color="#bfa078"/></linearGradient>
    <linearGradient id="sw-carpet" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8a5c34"/><stop offset="1" stop-color="#a9784a"/></linearGradient>
    <radialGradient id="sw-chand" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset=".45" stop-color="#ffd27a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="sw-door" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d2b374"/><stop offset=".35" stop-color="#b58a45"/><stop offset=".65" stop-color="#cba765"/><stop offset="1" stop-color="#a88450"/></linearGradient>
    <linearGradient id="sw-panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dcc085"/><stop offset=".5" stop-color="#b98d46"/><stop offset="1" stop-color="#9d7a3e"/></linearGradient>
    <pattern id="sw-lat" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H12M0 0V12" stroke="#7d5214" stroke-opacity=".28" stroke-width=".8"/><circle cx="6" cy="6" r="1.1" fill="#fff0b8" fill-opacity=".45"/></pattern>
    <filter id="sw-soft"><feGaussianBlur stdDeviation="1.4"/></filter>
  </defs>`

  /* ---- pieces ------------------------------------------------------------ */
  const rose = (cx, cy, r) => `<g><ellipse cx="${cx}" cy="${cy + r * 0.95}" rx="${r * 1.25}" ry="${r * 0.3}" fill="#2a0a10" opacity=".35"/><ellipse cx="${cx - r * 0.95}" cy="${cy + r * 0.25}" rx="${r * 0.8}" ry="${r * 0.38}" fill="#3f6e46" transform="rotate(-28 ${cx - r * 0.95} ${cy + r * 0.25})"/><ellipse cx="${cx + r * 0.95}" cy="${cy + r * 0.25}" rx="${r * 0.8}" ry="${r * 0.38}" fill="#3f6e46" transform="rotate(28 ${cx + r * 0.95} ${cy + r * 0.25})"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#sw-rose)" stroke="#cdb09e" stroke-width="${Math.max(0.35, r * 0.07)}"/><path d="M${cx - r * 0.35} ${cy} a${r * 0.35} ${r * 0.35} 0 1 1 ${r * 0.7} 0 a${r * 0.55} ${r * 0.55} 0 1 1 ${-r * 1.1} 0 a${r * 0.78} ${r * 0.78} 0 0 1 ${r * 0.3} ${-r * 0.85}" fill="none" stroke="#d3b5a2" stroke-width="${Math.max(0.3, r * 0.07)}"/></g>`
  const cluster = (cx, cy, r) => rose(cx - r * 0.85, cy + r * 0.2, r * 0.7) + rose(cx + r * 0.85, cy + r * 0.2, r * 0.7) + rose(cx, cy - r * 0.35, r)

  const pillar = (z, side) => {
    const s = side
    const xo = px(s * WALL, z)
    const xi = px(s * (WALL - 0.34), z)
    const top = py(CEIL, z)
    const bot = py(FLOOR, z)
    const x = Math.min(xo, xi)
    const w = Math.abs(xo - xi)
    const cap = (0.22 * F) / z
    return `<g><rect x="${x}" y="${top}" width="${w}" height="${bot - top}" fill="url(#sw-col)"/>
      <rect x="${x}" y="${top}" width="${w}" height="${cap}" fill="url(#sw-goldv)"/><rect x="${x - w * 0.08}" y="${top + cap}" width="${w * 1.16}" height="${cap * 0.4}" fill="url(#sw-gold)"/>
      <rect x="${x - w * 0.08}" y="${bot - cap * 1.5}" width="${w * 1.16}" height="${cap * 0.5}" fill="url(#sw-gold)"/><rect x="${x}" y="${bot - cap}" width="${w}" height="${cap}" fill="url(#sw-goldv)"/>
      <path d="M${x + w * 0.3} ${top + cap * 1.5}V${bot - cap * 1.5}M${x + w * 0.7} ${top + cap * 1.5}V${bot - cap * 1.5}" stroke="#b79a68" stroke-opacity=".5" stroke-width="${Math.max(0.4, w * 0.03)}"/></g>`
  }

  const chandelier = (z) => {
    const cx = VPX
    const cy = py(-1.25, z)
    const r = (0.62 * F) / z
    const top = py(CEIL, z)
    const tiers = [0.34, 0.62, 1].map((k, i) => {
      const ry = r * k * 0.28
      const yy = cy + (i - 1) * r * 0.42
      return `<ellipse cx="${cx}" cy="${yy}" rx="${r * k}" ry="${ry}" fill="none" stroke="url(#sw-gold)" stroke-width="${Math.max(0.8, r * 0.07)}"/>${Array.from({ length: 9 }, (_, j) => {
        const a = (j / 9) * Math.PI * 2
        const dx = Math.cos(a) * r * k
        const dy = Math.sin(a) * ry
        return `<circle cx="${(cx + dx).toFixed(1)}" cy="${(yy + dy + r * 0.1).toFixed(1)}" r="${Math.max(0.7, r * 0.055)}" fill="#fff6d2"/><path d="M${(cx + dx).toFixed(1)} ${(yy + dy).toFixed(1)}v${(r * 0.16).toFixed(1)}" stroke="#fff0b0" stroke-width="${Math.max(0.4, r * 0.025)}"/>`
      }).join('')}`
    })
    return `<g><circle cx="${cx}" cy="${cy}" r="${r * 2.1}" fill="url(#sw-chand)"/><path d="M${cx} ${top}V${cy - r * 0.9}" stroke="url(#sw-gold)" stroke-width="${Math.max(0.8, r * 0.05)}"/>
      ${tiers.join('')}<path d="M${cx - r * 0.12} ${cy - r * 0.9}L${cx} ${cy - r * 1.15}L${cx + r * 0.12} ${cy - r * 0.9}Z" fill="url(#sw-gold)"/><circle cx="${cx}" cy="${cy + r * 0.62}" r="${r * 0.12}" fill="#fff6d2"/></g>`
  }

  /* ---- the hall -------------------------------------------------------- */
  // far: the end wall and the mandap (z = 9)
  const FZ = 9.0
  const mandap = () => {
    const zf = 8.7
    const zb = 9.6
    const X = (x, z) => px(x, z)
    const Y = (y, z) => py(y, z)
    const colF = [-1.15, 1.15].map((x) => {
      const cx = X(x, zf)
      const w = (0.2 * F) / zf
      return `<rect x="${cx - w / 2}" y="${Y(-0.95, zf)}" width="${w}" height="${Y(FLOOR, zf) - Y(-0.95, zf)}" fill="url(#sw-gold)"/>${[0.2, 0.45, 0.7].map((t) => `<circle cx="${cx}" cy="${Y(FLOOR, zf) - (Y(FLOOR, zf) - Y(-0.95, zf)) * t}" r="${w * 0.9}" fill="url(#sw-rose)"/>`).join('')}`
    })
    const colB = [-0.8, 0.8].map((x) => {
      const cx = X(x, zb)
      const w = (0.2 * F) / zb
      return `<rect x="${cx - w / 2}" y="${Y(-0.95, zb)}" width="${w}" height="${Y(FLOOR, zb) - Y(-0.95, zb)}" fill="#c99a40" opacity=".85"/>`
    })
    const xl = X(-1.3, zf)
    const xr = X(1.3, zf)
    const roofY = Y(-0.95, zf)
    const garl = [-0.78, 0, 0.78]
      .map((x, i) => {
        const x0 = X(x - 0.4, zf)
        const x1 = X(x + 0.4, zf)
        return `<path d="M${x0} ${roofY + 1}Q${(x0 + x1) / 2} ${roofY + 18} ${x1} ${roofY + 1}" fill="none" stroke="${i === 1 ? '#fff' : '#f5a623'}" stroke-width="2.4" stroke-dasharray="1.6 1.9" stroke-linecap="round"/>`
      })
      .join('')
    const fire = `<path d="M${VPX - 5} ${Y(FLOOR, zf) - 1}C${VPX - 5} ${Y(FLOOR, zf) - 9} ${VPX - 1} ${Y(FLOOR, zf) - 11} ${VPX} ${Y(FLOOR, zf) - 17}C${VPX + 1} ${Y(FLOOR, zf) - 11} ${VPX + 5} ${Y(FLOOR, zf) - 9} ${VPX + 5} ${Y(FLOOR, zf) - 1}Z" fill="#ff9a2a"/><path d="M${VPX - 2.4} ${Y(FLOOR, zf) - 1}C${VPX - 2.4} ${Y(FLOOR, zf) - 6} ${VPX} ${Y(FLOOR, zf) - 8} ${VPX} ${Y(FLOOR, zf) - 11}C${VPX} ${Y(FLOOR, zf) - 8} ${VPX + 2.4} ${Y(FLOOR, zf) - 6} ${VPX + 2.4} ${Y(FLOOR, zf) - 1}Z" fill="#fff2a8"/>`
    return `<g>${colB.join('')}
      <path d="M${X(-1.1, zb)} ${Y(FLOOR, zb)}H${X(1.1, zb)}V${Y(-0.2, zb)}H${X(-1.1, zb)}Z" fill="#fff1c8" opacity=".92"/>
      ${colF.join('')}
      <path d="M${xl} ${roofY}H${xr}L${X(0.95, zf)} ${roofY - 9}H${X(-0.95, zf)}Z" fill="url(#sw-gold)"/>
      <path d="M${X(-0.95, zf)} ${roofY - 9}Q${VPX} ${roofY - 48} ${X(0.95, zf)} ${roofY - 9}Z" fill="url(#sw-goldv)"/>
      <path d="M${VPX} ${roofY - 36}v-12" stroke="#fff3c4" stroke-width="1.4"/><circle cx="${VPX}" cy="${roofY - 51}" r="2" fill="#fff3c4"/>
      ${Array.from({ length: 13 }, (_, i) => `<circle cx="${xl + ((xr - xl) * i) / 12}" cy="${roofY + 2}" r="2" fill="${i % 2 ? '#f5a623' : '#ffd36b'}"/>`).join('')}${garl}
      <path d="M${X(-1.3, zf)} ${Y(FLOOR, zf)}H${X(1.3, zf)}L${X(1.5, zf)} ${Y(FLOOR, zf) + 6}H${X(-1.5, zf)}Z" fill="#fff8ea"/>
      ${fire}${rose(X(-0.6, zf), Y(FLOOR, zf) - 3, 4)}${rose(X(0.6, zf), Y(FLOOR, zf) - 3, 4)}</g>`
  }

  const farLayer = () => {
    const x0 = px(-WALL, FZ)
    const x1 = px(WALL, FZ)
    const y0 = py(CEIL, FZ)
    const y1 = py(FLOOR, FZ)
    const arch = [-0.95, 0, 0.95]
      .map((x) => {
        const cx = px(x, FZ)
        const w = (0.5 * F) / FZ
        return `<path d="M${cx - w} ${y1}V${py(-0.7, FZ)}A${w} ${w} 0 0 1 ${cx + w} ${py(-0.7, FZ)}V${y1}Z" fill="#220510" opacity=".45" stroke="#d9a640" stroke-width=".8"/>`
      })
      .join('')
    return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#6e5236"/><circle cx="${VPX}" cy="${VPY + 4}" r="150" fill="url(#sw-halo)"/>${arch}${mandap()}`
  }

  // room: floor, carpet, side walls and ceiling (k = how far the whole hall scales)
  const room = () => {
    const zN = 0.9
    const zF = FZ
    const floorPoly = `${px(-9, zN)},${py(FLOOR, zN)} ${px(9, zN)},${py(FLOOR, zN)} ${px(WALL, zF)},${py(FLOOR, zF)} ${px(-WALL, zF)},${py(FLOOR, zF)}`
    const ceilPoly = `${px(-9, zN)},${py(CEIL, zN)} ${px(9, zN)},${py(CEIL, zN)} ${px(WALL, zF)},${py(CEIL, zF)} ${px(-WALL, zF)},${py(CEIL, zF)}`
    const wallL = `${px(-WALL, zN)},${py(CEIL, zN)} ${px(-WALL, zF)},${py(CEIL, zF)} ${px(-WALL, zF)},${py(FLOOR, zF)} ${px(-WALL, zN)},${py(FLOOR, zN)}`
    const wallR = `${px(WALL, zN)},${py(CEIL, zN)} ${px(WALL, zF)},${py(CEIL, zF)} ${px(WALL, zF)},${py(FLOOR, zF)} ${px(WALL, zN)},${py(FLOOR, zN)}`
    // floor tile lines
    let lines = ''
    for (let k = -4; k <= 4; k++) lines += `M${px(k * 0.4, zN)} ${py(FLOOR, zN)}L${px(k * 0.4, zF)} ${py(FLOOR, zF)}`
    for (let n = 0; n < 14; n++) {
      const z = 1.1 * Math.pow(1.22, n)
      if (z > zF) break
      lines += `M${px(-WALL, z)} ${py(FLOOR, z)}H${px(WALL, z)}`
    }
    // carpet runner
    const cp = `${px(-0.5, zN)},${py(FLOOR, zN)} ${px(0.5, zN)},${py(FLOOR, zN)} ${px(0.5, zF)},${py(FLOOR, zF)} ${px(-0.5, zF)},${py(FLOOR, zF)}`
    const edge = (x) => `M${px(x, zN)} ${py(FLOOR, zN)}L${px(x, zF)} ${py(FLOOR, zF)}`
    // coffers on the ceiling and lit niches on the walls
    let coffers = ''
    for (let n = 0; n < 9; n++) {
      const z = 1.3 * Math.pow(1.25, n)
      if (z > zF) break
      coffers += `M${px(-WALL, z)} ${py(CEIL, z)}H${px(WALL, z)}`
    }
    let niches = ''
    const zs = [2.1, 3.1, 4.3, 5.7, 7.3, 9]
    for (let i = 0; i < zs.length - 1; i++) {
      for (const s of [-1, 1]) {
        const a = zs[i] + 0.22
        const b = zs[i + 1] - 0.12
        niches += `<polygon points="${px(s * WALL, a)},${py(-1.35, a)} ${px(s * WALL, b)},${py(-1.35, b)} ${px(s * WALL, b)},${py(0.35, b)} ${px(s * WALL, a)},${py(0.35, a)}" fill="#ffe2a0" opacity=".5"/><polygon points="${px(s * WALL, a)},${py(-1.35, a)} ${px(s * WALL, b)},${py(-1.35, b)} ${px(s * WALL, b)},${py(0.35, b)} ${px(s * WALL, a)},${py(0.35, a)}" fill="none" stroke="#c9972f" stroke-width="${(0.9 * 4) / zs[i]}" stroke-opacity=".8"/>`
      }
    }
    return `<polygon points="${ceilPoly}" fill="url(#sw-ceil)"/><path d="${coffers}" stroke="#e4c27a" stroke-opacity=".5" stroke-width="1.2" fill="none"/>
      <polygon points="${wallL}" fill="url(#sw-wallL)"/><polygon points="${wallR}" fill="url(#sw-wallR)"/>${niches}
      <polygon points="${floorPoly}" fill="url(#sw-floor)"/><path d="${lines}" stroke="#bda57a" stroke-opacity=".38" stroke-width=".8" fill="none"/>
      <polygon points="${cp}" fill="url(#sw-carpet)"/><path d="${edge(-0.5)}${edge(0.5)}" stroke="#c9972f" stroke-width="1.6" fill="none"/><path d="${edge(-0.44)}${edge(0.44)}" stroke="#d9b868" stroke-width=".7" fill="none" stroke-opacity=".8"/>`
  }

  // the white roses lining the aisle
  const roseLine = () => {
    let out = ''
    const zs = [8.2, 6.6, 5.3, 4.2, 3.3, 2.6, 2.0, 1.55]
    for (const z of zs) {
      for (const s of [-1, 1]) out += cluster(px(s * 0.66, z), py(FLOOR, z) - (0.2 * F) / z, (0.25 * F) / z)
    }
    return out
  }

  // the doors' frame (an ivory marble wall with an arched opening, gold moulding, pilasters)
  const frame = () => {
    const x0 = 60
    const x1 = 300
    const ys = 250
    const r = 120
    const yb = 585
    const hole = `M${x0} ${yb}V${ys}A${r} ${r} 0 0 1 ${x1} ${ys}V${yb}Z`
    const veins = Array.from({ length: 16 }, (_, i) => {
      const a = (i * 97 + 13) % 360
      const x = (i * 71) % 360
      const y = (i * 131 + 20) % 640
      return `M${x} ${y}q${12 + (a % 20)} ${-10 + (a % 17)} ${24 + (a % 30)} ${(a % 13) - 6}t${20 + (a % 11)} ${(a % 9) - 4}`
    }).join('')
    const jewel = (cx, cy, rr) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="url(#sw-gold)"/><circle cx="${cx}" cy="${cy}" r="${rr * 0.5}" fill="#9d1f3d"/>`
    return `<svg class="fill" viewBox="0 0 360 640" aria-hidden="true">
      <defs><linearGradient id="sw-wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9996d"/><stop offset=".5" stop-color="#a98a60"/><stop offset="1" stop-color="#9a7c55"/></linearGradient></defs>
      <path fill-rule="evenodd" d="M-80 -80H440V720H-80Z ${hole}" fill="url(#sw-wall)"/>
      <path d="${veins}" stroke="#7d6240" stroke-opacity=".4" stroke-width=".8" fill="none"/>
      <path d="M${x0 - 10} ${yb + 12}V${ys}A${r + 10} ${r + 10} 0 0 1 ${x1 + 10} ${ys}V${yb + 12}" fill="none" stroke="url(#sw-goldv)" stroke-width="7"/>
      <path d="M${x0 - 20} ${yb + 12}V${ys}A${r + 20} ${r + 20} 0 0 1 ${x1 + 20} ${ys}V${yb + 12}" fill="none" stroke="url(#sw-gold)" stroke-width="2.4"/>
      <path d="M${x0} ${yb}V${ys}A${r} ${r} 0 0 1 ${x1} ${ys}V${yb}" fill="none" stroke="#7d5214" stroke-width="2.2" stroke-opacity=".7"/>
      ${Array.from({ length: 17 }, (_, i) => {
        const a = Math.PI + (i / 16) * Math.PI
        return jewel(180 + Math.cos(a) * (r + 15), ys + Math.sin(a) * (r + 15), i % 4 === 0 ? 4.6 : 2.4)
      }).join('')}
      <path d="M180 ${ys - r - 40}l16 22h-32z" fill="url(#sw-gold)"/>${jewel(180, ys - r - 30, 4)}
      <path d="M180 ${ys - r - 24}C168 ${ys - r - 10} 150 ${ys - r - 10} 142 ${ys - r - 2}M180 ${ys - r - 24}C192 ${ys - r - 10} 210 ${ys - r - 10} 218 ${ys - r - 2}" fill="none" stroke="url(#sw-gold)" stroke-width="2.2"/>
      ${[24, 336]
        .map((x) => `<rect x="${x - 15}" y="40" width="30" height="${yb - 40 + 12}" rx="3" fill="url(#sw-col)" stroke="#bda57a" stroke-width=".8"/><rect x="${x - 19}" y="40" width="38" height="14" fill="url(#sw-goldv)"/><rect x="${x - 19}" y="${yb - 4}" width="38" height="16" fill="url(#sw-goldv)"/><path d="M${x - 6} 64V${yb - 12}M${x + 6} 64V${yb - 12}" stroke="#bda57a" stroke-width=".8"/>`)
        .join('')}
      <rect x="0" y="${yb + 12}" width="360" height="60" fill="url(#sw-gold)" opacity=".0"/>
    </svg>`
  }

  // a door leaf (gold, embossed: raised panels, a lattice, studs and half a medallion at the seam)
  const door = (side) => {
    const W = 120
    const H = 455
    const inner = side === 'L' ? W : 0
    const med = Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} ${inner} 228)" d="M${inner} 228 C${inner - 6} 214 ${inner - 6} 198 ${inner} 188 C${inner + 6} 198 ${inner + 6} 214 ${inner} 228Z" fill="url(#sw-panel)" stroke="#7d5214" stroke-width=".8"/>`).join('')
    const panel = (y, h) => `<rect x="14" y="${y}" width="${W - 28}" height="${h}" rx="5" fill="url(#sw-panel)" stroke="#7d5214" stroke-width="1.4"/><rect x="14" y="${y}" width="${W - 28}" height="${h}" rx="5" fill="url(#sw-lat)"/><rect x="21" y="${y + 7}" width="${W - 42}" height="${h - 14}" rx="3" fill="none" stroke="#fff0b8" stroke-opacity=".6" stroke-width="1"/>`
    const studs = [36, 86, 134, 316, 366, 418]
      .map((y) => [20, W - 20].map((x) => `<circle cx="${x}" cy="${y}" r="3.2" fill="url(#sw-gold)" stroke="#7d5214" stroke-width=".6"/>`).join(''))
      .join('')
    const handleX = side === 'L' ? W - 15 : 15
    return `<svg class="fill" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <rect width="${W}" height="${H}" fill="url(#sw-door)"/><rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="none" stroke="#7d5214" stroke-width="2.4" stroke-opacity=".8"/>
      ${panel(18, 100)}${panel(128, 62)}${panel(266, 62)}${panel(338, 100)}
      <rect x="14" y="198" width="${W - 28}" height="60" fill="none"/>
      <circle cx="${inner}" cy="228" r="40" fill="url(#sw-door)" stroke="#7d5214" stroke-width="1.6"/><circle cx="${inner}" cy="228" r="34" fill="none" stroke="#fff0b8" stroke-opacity=".7" stroke-width="1"/>${med}<circle cx="${inner}" cy="228" r="9" fill="url(#sw-gold)" stroke="#7d5214" stroke-width="1"/>
      ${studs}
      <circle cx="${handleX}" cy="262" r="9" fill="none" stroke="url(#sw-goldv)" stroke-width="4"/><rect x="${handleX - 6}" y="250" width="12" height="6" rx="2" fill="url(#sw-goldv)"/>
    </svg>`
  }

  const petals = Array.from({ length: 14 }, (_, i) => {
    const x = 6 + ((i * 47) % 88)
    return `<i class="swp" style="left:${x}%;--d:${3.2 + (i % 5) * 0.55}s;--t:${5 + (i % 4) * 1.1}s;--r:${(i * 53) % 360}deg;--w:${(i % 2 ? 1 : -1) * (4 + (i % 3) * 3)}"></i>`
  }).join('')

  /* ---- assemble -------------------------------------------------------- */
  layer('far', FZ, null, farLayer())
  layer('room', 0, 2.1, room())
  layer('roses', 0, 3.1, roseLine())
  ;[7.6, 6.1, 4.8, 3.7, 2.8].forEach((z, i) => layer(`pil${i}`, z, null, pillar(z, -1) + pillar(z, 1)))
  ;[7.2, 5.1, 3.4].forEach((z, i) => layer(`ch${i}`, z, null, chandelier(z)))

  const style = document.createElement('style')
  style.textContent = css
  document.head.appendChild(style)

  const html = `<svg width="0" height="0" aria-hidden="true" style="position:absolute">${defs}</svg>
    <div class="sw-base"></div>
    ${layers.slice(0, 1).join('')}
    ${layers.slice(1, 3).join('')}
    ${layers.slice(3, 8).join('')}
    ${layers.slice(8).join('')}
    <div class="sw-petals" aria-hidden="true">${petals}</div>
    <div class="sw-dim"></div>
    <div class="sw-bloom"></div><div class="sw-passdim"></div>
    <div class="sw-portal"><div class="sw-door sw-doorL">${door('L')}<i class="sw-shine"></i></div><div class="sw-door sw-doorR">${door('R')}<i class="sw-shine"></i></div><div class="sw-seam"></div><div class="sw-frame">${frame()}</div></div>`

  return { html, ms: 7940 }
})()

FilmKit.start({ opener: FilmOpener, families: 'gold', lights: 'diya', note: 'box', shower: { title: 'Shower your blessings', button: 'Shower blessings ✦', kind: 'gold' }, layout: 'panels', celTitle: 'The festivities', fx: 'gold' })
