/* =============================================================================
   Wedding invitation film — scenes and player.
   Wording comes from core.js (invitationData), the set from art.js.
   One painted set stays on screen; each scene only adds its words and tells the
   set where to put the camera (data-land) and what hour it is (data-sky).
   ========================================================================== */

'use strict'

const F = buildFields()
const SCENE_MS = 9000
const e = escapeHtml

/* ---------------------------------------------------------------- small builders */
const guLine = (text, cls = 'line-gu', d = 0) => `<p class="${cls} gu rv" lang="gu" style="--d:${d}s">${e(text)}</p>`
const orn = (d = 0) => `<div class="orn rv" style="--d:${d}s" aria-hidden="true"><i></i></div>`

// the date block of the reference: weekday | big date | month, then the year between two rules
function dateBar(day, d = 0) {
  return `
    <div class="datebar rv" style="--d:${d}s">
      <span class="side side--l">${e(day.weekday)}<small lang="gu">${e(day.weekdayGu)}</small></span>
      <span class="num">${day.dayLabel}<sup>${day.ord}</sup></span>
      <span class="side side--r">${e(day.monthName)}<small lang="gu">${e(day.monthGu)}</small></span>
    </div>
    <p class="year rv" style="--d:${d + 0.2}s"><b></b>${day.year}<b></b></p>`
}

function dayTitle(day, d = 0) {
  return `<h2 class="dtitle${day.title.en.length > 14 ? ' dtitle--long' : ''} rv" style="--d:${d}s"><span class="script">${e(day.title.en)}</span><span class="gu" lang="gu">${e(day.title.gu)}</span></h2>`
}

function schedule(day, { start = 1.2, step = 0.5, tight = false } = {}) {
  return `<ol class="sched${tight ? ' sched--tight' : ''}">${day.events
    .map((ev, i) => `<li class="rv" style="--d:${(start + i * step).toFixed(2)}s"><time>${e(ev.label)}</time><span><span class="en">${e(ev.en)}</span><span class="gu" lang="gu">${e(ev.gu)}</span></span></li>`)
    .join('')}</ol>`
}

function petals(colours, n = 16) {
  return Array.from({ length: n }, (_, i) =>
    `<i class="petal" style="--x:${(i * (100 / n) + rand(0, 100 / n)).toFixed(1)}%;--c:${colours[i % colours.length]};--t:${rand(6, 10).toFixed(1)}s;--dl:${rand(0, 6).toFixed(1)}s;--sw:${rand(-14, 14).toFixed(0)}cqw;--s:${rand(1.6, 3).toFixed(1)}cqw"></i>`).join('')
}

const PETALS = ['#e8579a', '#f2c14e', '#fff6ea', '#c9192f']

/* ---------------------------------------------------------------- the scenes */
function buildScenes() {
  const [d1, d2, d3] = F.days
  const s = []

  s.push({
    key: 'blessing',
    label: 'Shree Ganeshaya Namah',
    sky: 'dusk',
    land: 'high',
    ms: 8500,
    html: `<div class="txt" style="--top:20.5cqh">
      ${ganeshaSvg('ganesha rv')}
      <p class="bless gu rv" lang="gu" style="--d:1.1s">${e(F.blessing.gu)}</p>
      <p class="bless-en rv" style="--d:1.5s">|| ${e(F.blessing.en)} ||</p>
      ${orn(2)}
      ${guLine(F.blessing.guLine, 'line-gu', 2.3)}
      <p class="line rv" style="--d:2.6s">${e(F.blessing.enLine)}</p>
    </div>`,
  })

  s.push({
    key: 'bride',
    label: 'The invitation',
    sky: 'dusk',
    land: 'mid',
    html: `<div class="txt" style="--top:22cqh">
      <p class="eyebrow rv" style="--d:.2s">Together with their families</p>
      <p class="eyebrow eyebrow--gu gu rv" lang="gu" style="--d:.4s">સહ પરિવાર</p>
      ${orn(0.6)}
      <p class="parents rv" style="--d:.9s">${e(F.brideParents.en)}</p>
      ${guLine(F.brideParents.gu, 'parents-gu', 1.1)}
      <p class="line rv" style="--d:1.9s;margin-top:3.2cqw">invite you to the wedding of their daughter</p>
      ${guLine('તેમની સુપુત્રીના શુભ લગ્ન પ્રસંગે આપ સૌને હાર્દિક આમંત્રણ', 'line-gu', 2.1)}
      <p class="script name rv" style="--d:2.9s;margin-top:2cqw">${e(F.bride.name)}</p>
      <p class="name-gu gu rv" lang="gu" style="--d:3.3s">ચિ. ${e(F.bride.gu)}</p>
    </div>`,
  })

  s.push({
    key: 'groom',
    label: 'The families',
    sky: 'dusk',
    land: 'mid',
    html: `<div class="txt" style="--top:22cqh">
      <p class="eyebrow rv" style="--d:.2s">to be united in marriage with</p>
      <p class="eyebrow eyebrow--gu gu rv" lang="gu" style="--d:.4s">સાથે લગ્નગ્રંથિથી જોડાશે</p>
      <p class="script name rv" style="--d:.9s;margin-top:3cqw">${e(F.groom.name)}</p>
      <p class="name-gu gu rv" lang="gu" style="--d:1.3s">ચિ. ${e(F.groom.gu)}</p>
      ${orn(1.8)}
      <p class="eyebrow rv" style="--d:2.1s">son of</p>
      <p class="eyebrow eyebrow--gu gu rv" lang="gu" style="--d:2.2s">સુપુત્ર</p>
      <p class="parents rv" style="--d:2.5s;margin-top:1.6cqw">${e(F.groomParents.en)}</p>
      ${guLine(F.groomParents.gu, 'parents-gu', 2.7)}
    </div>`,
  })

  // day 1 — engagement at dusk
  s.push({
    key: 'day1',
    label: `${d1.long} · ${d1.title.en}`,
    sky: d1.sky || 'dusk',
    land: 'high',
    ms: 9500,
    html: `<div class="txt" style="--top:19.5cqh">${dayTitle(d1, 0.2)}${dateBar(d1, 0.6)}${schedule(d1, { start: 1.4, step: 0.6 })}</div>`,
  })

  // day 2 — the whole day, dawn to night; each function lights up in turn as the sky changes
  const cueStart = 1100 // the first row appears at 1.1 s; each next row 1.7 s later
  const cueStep = 1700
  s.push({
    key: 'day2',
    label: `${d2.long} · ${d2.title.en}`,
    sky: d2.events[0].sky || 'dawn',
    land: 'low',
    ms: cueStart + cueStep * d2.events.length + 1500,
    html: `<div class="txt" style="--top:19cqh">${dayTitle(d2, 0.2)}${dateBar(d2, 0.5)}${schedule(d2, { start: 1.1, step: cueStep / 1000, tight: true })}</div>`,
    cues: d2.events.map((ev, i) => ({ at: cueStart + cueStep * i + 400, sky: ev.sky, row: i })),
  })

  // day 3 — the wedding, by the sacred fire at noon
  s.push({
    key: 'day3',
    label: `${d3.long} · ${d3.title.en}`,
    sky: d3.sky || 'noon',
    land: 'high',
    ms: 9500,
    fx: PETALS,
    html: `<div class="txt" style="--top:19.5cqh">${dayTitle(d3, 0.2)}${dateBar(d3, 0.6)}${schedule(d3, { start: 1.4, step: 0.6 })}</div>`,
  })

  // the venue — one place for every function
  const v = F.venue
  s.push({
    key: 'venue',
    label: 'The venue',
    sky: 'golden',
    land: 'mid',
    html: `<div class="txt" style="--top:21cqh">
      <svg class="pin rv" viewBox="0 0 24 24" aria-hidden="true" style="--d:.2s"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>
      <p class="eyebrow rv" style="--d:.5s">${e(v.en)}</p>
      <p class="eyebrow eyebrow--gu gu rv" lang="gu" style="--d:.7s">${e(v.gu)}</p>
      ${orn(0.9)}
      <p class="venue rv" style="--d:1.2s">${e(v.name)}</p>
      <div class="chips rv" style="--d:1.7s">${F.days.map((d) => `<span>${d.dayNumber} ${e(d.monthName.slice(0, 3))}</span>`).join('')}</div>
      <a class="btn rv" style="--d:2.1s" href="${e(v.mapUrl)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>Open in Google Maps</a>
    </div>`,
  })

  // the finale — countdown, RSVP and the hosts
  s.push({
    key: 'finale',
    label: 'See you there',
    sky: 'dusk',
    land: 'low',
    ms: 0, // stays until the guest moves on
    fx: PETALS,
    html: `<div class="txt" style="--top:19.5cqh">
      <p class="script closing rv" style="--d:.2s">${e(F.closing.en)}</p>
      ${guLine(F.closing.gu, 'line-gu', 0.5)}
      <div class="cd rv" style="--d:.9s" aria-label="Time to the first celebration">
        <div><b data-c="days">00</b><span>Days</span><small lang="gu">દિવસ</small></div>
        <div><b data-c="hours">00</b><span>Hours</span><small lang="gu">કલાક</small></div>
        <div><b data-c="minutes">00</b><span>Min</span><small lang="gu">મિનિટ</small></div>
        <div><b data-c="seconds">00</b><span>Sec</span><small lang="gu">સેકન્ડ</small></div>
      </div>
      ${orn(1.2)}
      <p class="eyebrow rv" style="--d:1.4s">RSVP</p>
      <p class="eyebrow eyebrow--gu gu rv" lang="gu" style="--d:1.5s">સંપર્ક</p>
      <p class="phone rv" style="--d:1.7s">${e(F.phoneShown)}</p>
      <div class="btns rv" style="--d:2s">
        <a class="btn" href="${e(F.telHref)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</a>
        <a class="btn" href="${e(F.waHref)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.7z"/></svg>WhatsApp</a>
      </div>
      <p class="hosts rv" style="--d:2.4s">${e(F.hosts.en)}</p>
      ${guLine(F.hosts.gu, 'parents-gu', 2.5)}
    </div>`,
  })

  return s
}

/* ---------------------------------------------------------------- player */
function init() {
  const stage = $('#stage')
  const land = Art.land()
  $('#art').innerHTML = land.back
  $('#garden').innerHTML = land.garden
  $('#front').innerHTML = land.front
  const frame = Art.frame()
  $('#frame').innerHTML = frame.arch
  $('#lights').innerHTML = frame.lights
  $('#glow').innerHTML = Art.glow()

  const list = buildScenes().map((sc) => ({ ...sc, ms: sc.ms ?? SCENE_MS })) // ms: 0 = stay on this scene
  $('#film').innerHTML = list
    .map((sc, i) => `<section class="scene scene--${sc.key}" data-i="${i}" aria-label="${e(sc.label)}" aria-hidden="true">${sc.html}</section>`)
    .join('')
  $('#bars').innerHTML = list.map(() => '<span><i></i></span>').join('')

  const scenes = $$('.scene')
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
  let cueAt = 0

  // the poster
  const byMonth = []
  for (const d of F.days) {
    const last = byMonth[byMonth.length - 1]
    if (last && last.month === d.monthName) last.days.push(d.dayLabel)
    else byMonth.push({ month: d.monthName, gu: d.monthGu, days: [d.dayLabel] })
  }
  $('#cover-bless').textContent = F.blessing.gu
  $('#cover-names').innerHTML = `${e(F.bride.name)} <em>&amp;</em> ${e(F.groom.name)}`
  $('#cover-dates').innerHTML = byMonth
    .map((m) => `<div class="col"><b>${m.days.join(' · ')}</b><span>${e(m.month)}</span><small lang="gu">${e(m.gu)}</small></div>`)
    .join('')
  $('#cover-year').textContent = String(F.year)
  $('#cover-script').textContent = 'Together with our families, we invite you to celebrate'

  function paintBars() {
    fills.forEach((f, n) => {
      const ms = list[index]?.ms
      const k = n < index ? 1 : n > index ? 0 : ms ? Math.min(1, elapsed / ms) : 1
      f.style.transform = `scaleX(${k})`
    })
  }

  function runCues() {
    const cues = list[index].cues
    if (!cues) return
    while (cueAt < cues.length && elapsed >= cues[cueAt].at) {
      const c = cues[cueAt++]
      stage.dataset.sky = c.sky
      const rows = $$('.sched li', scenes[index])
      rows.forEach((li, i) => li.classList.toggle('is-now', i === c.row))
    }
  }

  function tick(t) {
    if (!paused) elapsed = t - t0
    paintBars()
    runCues()
    const ms = list[index].ms
    if (ms && elapsed >= ms) return go(index + 1)
    raf = requestAnimationFrame(tick)
  }

  function go(n) {
    n = Math.max(0, Math.min(scenes.length - 1, n))
    cancelAnimationFrame(raf)
    const prev = scenes[index]
    scenes.forEach((s) => s.classList.remove('is-prev'))
    if (prev && prev !== scenes[n]) {
      prev.classList.remove('is-active')
      prev.classList.add('is-prev')
      prev.setAttribute('aria-hidden', 'true')
    }
    index = n
    const el = scenes[n]
    $$('.sched li', el).forEach((li) => li.classList.remove('is-now'))
    el.classList.remove('is-active')
    void el.offsetWidth
    el.classList.add('is-active')
    el.setAttribute('aria-hidden', 'false')
    label.textContent = list[n].label
    stage.dataset.land = list[n].land
    stage.dataset.sky = list[n].sky
    stage.classList.toggle('is-last', n === scenes.length - 1)
    $('#fx').innerHTML = list[n].fx ? petals(list[n].fx) : ''
    cueAt = 0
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
