/* =============================================================================
   Wedding invitation film — scenes and player.
   Built scene by scene like the reference reel:

     swing arch -> palace garden + Ganesha ink -> names (couple dancing)
     -> Engagement -> the drive to the venue -> Mandap & Mamera -> Haldi
     -> Sangeet -> Wedding -> RSVP

   Wording comes from core.js (invitationData); the couple's pictures are
   assets/scenes/*.jpg, the drawn scenes (Ganesha garden, venue drive, fireworks)
   come from art.js, people.js and scenes-art.js. Each scene plays on its own timer; the words are
   timed with CSS delays (--d) so they land together with the art.
   ========================================================================== */

'use strict'

const F = buildFields()
const e = escapeHtml

/* ---------------------------------------------------------------- small builders */
const rv = (cls, html, d = 0, tag = 'p') => `<${tag} class="${cls} rv" style="--d:${d}s">${html}</${tag}>`
const guRv = (text, cls, d) => `<p class="${cls} gu rv" lang="gu" style="--d:${d}s">${e(text)}</p>`

// letters appear one after another (English only; Gujarati letters join up, so it fades in as a line)
function typed(text, d = 0, step = 0.045, cls = '') {
  const chars = typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter().segment(text)].map((s) => s.segment) : [...text]
  return `<span class="typed ${cls}" role="text" aria-label="${e(text)}">${chars.map((ch, i) => `<span aria-hidden="true" style="--d:${(d + i * step).toFixed(2)}s">${ch === ' ' ? '&nbsp;' : e(ch)}</span>`).join('')}</span>`
}

// the date block of the reference: weekday | big date | month, then the year between two rules
function dateBox(day, d = 0) {
  return `
    <div class="db" style="--d:${d}s">
      <span class="db__side db__side--l">${e(day.weekday)}<small class="gu" lang="gu">${e(day.weekdayGu)}</small></span>
      <span class="db__num"><i></i>${day.dayLabel}<sup>${day.ord}</sup><i></i></span>
      <span class="db__side db__side--r">${e(day.monthName)}<small class="gu" lang="gu">${e(day.monthGu)}</small></span>
    </div>
    <p class="db__year rv" style="--d:${d + 0.8}s"><b></b>${day.year}<b></b></p>`
}

function sched(events, start = 0, step = 0.5) {
  return `<ol class="sched">${events
    .map((ev, i) => `<li class="rv" style="--d:${(start + i * step).toFixed(2)}s"><time>${e(ev.label)}</time><span><span class="en">${e(ev.en)}</span><span class="gu" lang="gu">${e(ev.gu)}</span></span></li>`)
    .join('')}</ol>`
}

function title(en, gu, d = 0) {
  return `<h2 class="ttl${en.length > 12 ? ' ttl--long' : ''} rv" style="--d:${d}s"><span class="script">${e(en)}</span><span class="gu ttl__gu" lang="gu">${e(gu)}</span></h2>`
}

// Ganesha's strokes draw one after another
function ganesha(cls) {
  let k = 0
  return ganeshaSvg(cls).replace(/<path /g, () => `<path style="--k:${k++}" `)
}

function petals(colours, n = 16) {
  return Array.from({ length: n }, (_, i) =>
    `<i class="petal" style="--x:${(i * (100 / n) + rand(0, 100 / n)).toFixed(1)}%;--c:${colours[i % colours.length]};--t:${rand(6, 10).toFixed(1)}s;--dl:${rand(0, 6).toFixed(1)}s;--sw:${rand(-14, 14).toFixed(0)}cqw;--s:${rand(1.6, 3).toFixed(1)}cqw"></i>`).join('')
}
const PETALS = ['#e8579a', '#f2c14e', '#fff6ea', '#c9192f']
const YELLOW = ['#f6b800', '#ffd34a', '#ff9f1c', '#fff2b0']
const ROSE = ['#f4a3bb', '#fde1e8', '#f08aa8', '#fff6ea']

/* ---------------------------------------------------------------- the couple's pictures
   One picture per function in assets/scenes/<key>.jpg: Kirti and Dharmil in that day's outfits and
   setting, with calm sky above for the words. It drifts slowly towards the couple (see .photo in
   styles.css) under a soft veil that keeps the words readable. */
const photo = (key, veil = key) =>
  `<div class="photo photo--${key}"><img src="assets/scenes/${key}.jpg" alt="" width="768" height="1360" decoding="async" draggable="false" /></div><div class="veil veil--${veil}" aria-hidden="true"></div>`

/* ---------------------------------------------------------------- the ink blot that turns into Ganesha */
function ink() {
  const drops = Array.from({ length: 26 }, () => {
    const a = rand(0, Math.PI * 2)
    const r = rand(26, 58)
    return `<circle cx="${(60 + Math.cos(a) * r).toFixed(1)}" cy="${(60 + Math.sin(a) * r * 0.8).toFixed(1)}" r="${rand(0.8, 3.6).toFixed(1)}" style="--dx:${(Math.cos(a) * rand(6, 22)).toFixed(1)}px;--dy:${(Math.sin(a) * rand(6, 18)).toFixed(1)}px;animation-delay:${rand(0, 0.5).toFixed(2)}s"/>`
  }).join('')
  return `<svg class="ink" viewBox="0 0 120 120" aria-hidden="true">
    <defs><filter id="rough" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="3" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="16"/></filter></defs>
    <g filter="url(#rough)"><ellipse class="ink__blot" cx="60" cy="62" rx="30" ry="22" fill="#2a3aa6"/><g class="ink__drops" fill="#2a3aa6">${drops}</g></g>
  </svg>`
}

/* ---------------------------------------------------------------- the wedding picture — used twice
   (the Wedding scene arrives with a burst of light and fireworks; the finale is the same picture, settled) */
function weddingSet(settled) {
  return `${photo('wedding', settled ? 'finale' : 'wedding')}${settled ? '' : `${Scenes.wedding().fireworks}<div class="flash" aria-hidden="true"></div>`}`
}

/* ---------------------------------------------------------------- the scenes */
function buildScenes() {
  const [d1, d2, d3] = F.days
  const [mandap, mamera, lunch2, haldi, sangeet, dinner2] = d2.events
  const v = F.venue
  const s = []

  // 1. the opening: the couple on a flower swing (the poster behind the cover, then a slow move towards them)
  s.push({
    key: 'prologue',
    label: 'Kirti & Dharmil',
    ms: 5200,
    art: photo('prologue'),
    text: '',
  })

  // 2. the garden: an ink blot, Ganesha, the blessing
  s.push({
    key: 'garden',
    label: 'Shree Ganeshaya Namah',
    ms: 7600,
    art: Scenes.garden(),
    text: `<div class="txt" style="--top:11cqh">
      ${ink()}
      ${ganesha('ganesha')}
      <p class="bless gu rv" lang="gu" style="--d:4.1s">${e(F.blessing.gu)}</p>
      <p class="bless-en" aria-label="${e(F.blessing.en)}">${typed(F.blessing.en.toUpperCase(), 4.7, 0.055)}</p>
    </div>`,
  })

  // 3. the names; the couple dance up from the bottom
  s.push({
    key: 'names',
    label: 'The invitation',
    ms: 11000,
    art: photo('names'),
    ghost: `<div class="txt txt--ghost" style="--top:11cqh">${ganesha('ganesha ganesha--done')}<p class="bless gu" lang="gu">${e(F.blessing.gu)}</p><p class="bless-en">${e(F.blessing.en.toUpperCase())}</p></div>`,
    text: `<div class="txt txt--names" style="--top:10cqh">
      ${rv('intro', e(F.blessing.enLine) + ', we invite you to witness the magical moment when', 0.9)}
      ${guRv(F.blessing.guLine, 'intro-gu', 1.1)}
      ${rv('nm script', `${e(F.bride.name)} ${e(F.bride.surname)}`, 1.7)}
      ${rv('par', `(D/o ${e(F.brideParents.en)})`, 2.2)}
      ${guRv(`ચિ. ${F.bride.gu} · સુપુત્રી ${F.brideParents.gu}`, 'par-gu', 2.4)}
      ${rv('ties script', 'Ties the Knot with', 3.4)}
      ${guRv('સાથે લગ્નગ્રંથિથી જોડાશે', 'par-gu', 3.6)}
      ${rv('nm script', `${e(F.groom.name)} ${e(F.groom.surname)}`, 4.3)}
      ${rv('par', `(S/o ${e(F.groomParents.en)})`, 4.8)}
      ${guRv(`ચિ. ${F.groom.gu} · સુપુત્ર ${F.groomParents.gu}`, 'par-gu', 5)}
      ${rv('para', 'A tale of love, family and new beginnings is about to unfold.', 6)}
    </div>`,
    fx: ROSE,
  })

  // 4. Engagement — 31 January
  s.push({
    key: 'engage',
    label: `${d1.long} · Engagement`,
    ms: 9500,
    art: photo('engage'),
    text: `<div class="txt" style="--top:10cqh">
      ${title('Engagement', d1.title.gu, 1.4)}
      <p class="tag">${typed('A promise for a lifetime', 2.4)}</p>
      ${dateBox(d1, 3.6)}
      ${sched(d1.events, 5, 0.5)}
    </div>`,
    fx: ROSE,
  })

  // 5. the drive to the venue
  s.push({
    key: 'venue',
    label: 'The venue',
    ms: 9500,
    art: Scenes.venue(),
    text: `<div class="txt" style="--top:13cqh">
      ${rv('from', 'Venue', 0.8)}
      ${rv('venue-name', e(v.name), 1.2)}
      ${rv('venue-sub', e(v.en), 2)}
      ${guRv(v.gu, 'venue-gu', 2.2)}
      ${rv('script tag-script', 'A beautiful beginning to our forever tale', 3)}
      <a class="btn rv" style="--d:3.8s" href="${e(v.mapUrl)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>Open in Google Maps</a>
    </div>`,
  })

  // 6. Mandap & Mamera — 1 February morning
  s.push({
    key: 'mandap',
    label: `${d2.long} · Mandap & Mamera`,
    ms: 10000,
    art: photo('mandap'),
    text: `<div class="txt" style="--top:13cqh">
      ${title('Mandap & Mamera', `${mandap.gu} · ${mamera.gu}`, 1.2)}
      <p class="tag">${typed('Blessings, rituals & togetherness', 2.2, 0.04)}</p>
      ${dateBox(d2, 3.6)}
      ${sched([mandap, mamera, lunch2], 5, 0.5)}
    </div>`,
    fx: ['#ffb52e', '#f58a12', '#fff6ea', '#e8579a'],
  })

  // 7. Haldi — 1 February afternoon
  s.push({
    key: 'haldi',
    label: `${d2.long} · Haldi`,
    ms: 8500,
    art: photo('haldi'),
    text: `<div class="txt" style="--top:12cqh">
      ${title('Haldi', haldi.gu, 0.8)}
      <p class="tag">${typed('Sunshine, turmeric & laughter', 1.6, 0.04)}</p>
      ${dateBox(d2, 2.8)}
      ${sched([haldi], 4.4, 0.5)}
    </div>`,
    fx: YELLOW,
  })

  // 8. Sangeet — 1 February evening
  s.push({
    key: 'sangeet',
    label: `${d2.long} · Sangeet`,
    ms: 10500,
    art: `<div class="zoom">${photo('sangeet')}</div><div class="ballwipe" aria-hidden="true"></div>`,
    text: `<div class="txt" style="--top:4.5cqh">
      ${title('Sangeet', sangeet.gu, 2.4)}
      <p class="tag">${typed('A night of music, dance & joy', 3.2, 0.04)}</p>
      ${dateBox(d2, 4.2)}
      ${sched([sangeet, dinner2], 5.6, 0.5)}
    </div>`,
  })

  // 9. Wedding — 2 February
  s.push({
    key: 'wedding',
    label: `${d3.long} · Wedding`,
    ms: 10500,
    art: weddingSet(false),
    text: `<div class="txt" style="--top:14cqh">
      ${title('Wedding', d3.title.gu, 2.4)}
      <p class="tag">${typed('Seven vows, one forever', 3.2, 0.045)}</p>
      ${dateBox(d3, 4.2)}
      ${sched(d3.events, 5.6, 0.5)}
    </div>`,
    fx: PETALS,
  })

  // 10. the finale — countdown, RSVP and the hosts (same set, settled)
  s.push({
    key: 'finale',
    label: 'See you there',
    ms: 0, // stays until the guest moves on
    art: weddingSet(true),
    text: `<div class="txt" style="--top:10.5cqh">
      ${rv('script closing', e(F.closing.en), 0.2)}
      ${guRv(F.closing.gu, 'line-gu', 0.5)}
      <div class="cd rv" style="--d:.9s" aria-label="Time to the first celebration">
        <div><b data-c="days">00</b><span>Days</span><small class="gu" lang="gu">દિવસ</small></div>
        <div><b data-c="hours">00</b><span>Hours</span><small class="gu" lang="gu">કલાક</small></div>
        <div><b data-c="minutes">00</b><span>Min</span><small class="gu" lang="gu">મિનિટ</small></div>
        <div><b data-c="seconds">00</b><span>Sec</span><small class="gu" lang="gu">સેકન્ડ</small></div>
      </div>
      ${rv('rsvp-l', 'RSVP', 1.3)}
      ${rv('phone', e(F.phoneShown), 1.5)}
      <div class="btns rv" style="--d:1.8s">
        <a class="btn" href="${e(F.telHref)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</a>
        <a class="btn" href="${e(F.waHref)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/></svg>WhatsApp</a>
        <a class="btn" href="${e(v.mapUrl)}" target="_blank" rel="noopener" aria-label="Open ${e(v.name)} in Google Maps"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>Maps</a>
      </div>
      ${rv('hosts', e(F.hosts.en), 2.5)}
      ${guRv(F.hosts.gu, 'hosts-gu', 2.6)}
    </div>`,
    fx: PETALS,
  })

  return s
}

/* ---------------------------------------------------------------- player */
function init() {
  const stage = $('#stage')
  $('#defs').innerHTML = Scenes.defs()

  const list = buildScenes()
  $('#film').innerHTML = list
    .map((sc, i) => `<section class="scene sc-${sc.key}" data-i="${i}" aria-label="${e(sc.label)}" aria-hidden="true"><div class="bg"></div>${sc.art}${sc.ghost || ''}${sc.text}</section>`)
    .join('')
  $('#bars').innerHTML = list.map(() => '<span><i></i></span>').join('')

  const scenes = $$('.scene')
  scenes[0].classList.add('is-poster') // the first frame sits behind the cover until the invitation is opened
  const fills = $$('#bars i')
  const label = $('#label')
  const pauseBtn = $('#pause-btn')
  const music = createMusic(F.music, $('#sound-btn'))
  let index = -1
  let t0 = 0
  let elapsed = 0
  let paused = false
  let raf = 0
  let started = false

  // the poster
  const byMonth = []
  for (const d of F.days) {
    const last = byMonth[byMonth.length - 1]
    if (last && last.month === d.monthName) last.days.push(d.dayNumber)
    else byMonth.push({ month: d.monthName, days: [d.dayNumber] })
  }
  $('#cover-bless').textContent = F.blessing.gu
  $('#cover-names').innerHTML = `${e(F.bride.name)} <em>&amp;</em> ${e(F.groom.name)}`
  $('#cover-dates').textContent = `${byMonth.map((m) => `${m.days.join(' · ')} ${m.month}`).join(' · ')} ${F.year}`
  $('#cover-script').textContent = 'Together with our families, we invite you to celebrate'

  function paintBars() {
    fills.forEach((f, n) => {
      const ms = list[index]?.ms
      const k = n < index ? 1 : n > index ? 0 : ms ? Math.min(1, elapsed / ms) : 1
      f.style.transform = `scaleX(${k})`
    })
  }

  function tick(t) {
    if (!paused) elapsed = t - t0
    paintBars()
    const ms = list[index].ms
    if (ms && elapsed >= ms) return go(index + 1)
    raf = requestAnimationFrame(tick)
  }

  function go(n) {
    n = Math.max(0, Math.min(scenes.length - 1, n))
    cancelAnimationFrame(raf)
    const prev = scenes[index]
    // is-on = playing or just finished (keeps its last frame under the next scene while that fades in)
    scenes.forEach((s) => {
      s.classList.remove('is-prev', 'is-poster')
      if (s !== prev) s.classList.remove('is-on', 'is-active')
    })
    if (prev && prev !== scenes[n]) {
      prev.classList.remove('is-active')
      prev.classList.add('is-prev')
      prev.setAttribute('aria-hidden', 'true')
    }
    index = n
    const el = scenes[n]
    el.classList.remove('is-active', 'is-on')
    void el.offsetWidth
    el.classList.add('is-active', 'is-on')
    el.setAttribute('aria-hidden', 'false')
    label.textContent = list[n].label
    stage.dataset.scene = list[n].key
    stage.classList.toggle('is-last', n === scenes.length - 1)
    $('#fx').innerHTML = list[n].fx ? petals(list[n].fx) : ''
    elapsed = 0
    t0 = performance.now()
    setPaused(false)
    raf = requestAnimationFrame(tick)
  }

  function setPaused(on) {
    if (on === paused) return
    paused = on
    stage.classList.toggle('is-paused', on)
    pauseBtn.setAttribute('aria-label', on ? 'Play' : 'Pause')
    pauseBtn.classList.toggle('is-paused', on)
    if (!on) t0 = performance.now() - elapsed
  }

  function begin() {
    if (started) return
    started = true
    music.start()
    music.reveal()
    stage.classList.add('is-started')
    go(0)
  }

  $('#open-btn').addEventListener('click', begin)
  $('#next-btn').addEventListener('click', () => go(index + 1))
  $('#prev-btn').addEventListener('click', () => go(index - 1))
  pauseBtn.addEventListener('click', () => setPaused(!paused))
  $('#replay-btn').addEventListener('click', () => {
    music.restart()
    go(0)
  })
  document.addEventListener('keydown', (ev) => {
    if (!started) return
    if (ev.key === 'ArrowRight') go(index + 1)
    if (ev.key === 'ArrowLeft') go(index - 1)
    if (ev.key === ' ' && !ev.target.closest?.('a, button')) {
      ev.preventDefault()
      setPaused(!paused)
    }
  })

  function paintCount() {
    const p = countdownParts(F.target)
    $$('[data-c]').forEach((el) => (el.textContent = String(p[el.dataset.c]).padStart(2, '0')))
  }
  paintCount()
  setInterval(paintCount, 1000)
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
else init()
