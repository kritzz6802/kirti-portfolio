/* =============================================================================
   Engagement invitation film — scenes and player.
   Follows the beats of a reference engagement-invitation reel:

     wax seal and silk curtain -> Ganesha in a maple-leaf wreath + shloka
     -> "Engagement Moment · Finally Wait is Over" (couple walking)
     -> "Kirti and Dharmil are getting Engaged" (holding hands)
     -> "Save the Date" (golden ring) -> "You are cordially invited" (arch)
     -> the date, time and venue card (the couple twirl)

   The four illustrated scenes (walk, hands, arch, twirl) are short looping video clips
   (assets/video/*.mp4) laid over their still picture (assets/scenes/*.jpg).

   Wording comes from core.js (invitationData); pictures are assets/scenes/*.jpg and
   the drawn pieces come from art.js. Each scene plays on its own timer; the words
   are timed with CSS delays (--d) so they land together with the art.
   ========================================================================== */

'use strict'

const F = buildFields()
const e = escapeHtml

/* ---------------------------------------------------------------- small builders */
const rv = (cls, html, d = 0, tag = 'p') => `<${tag} class="${cls} rv" style="--d:${d}s">${html}</${tag}>`
const bl = (cls, html, d = 0, tag = 'span') => `<${tag} class="${cls} bl" style="--d:${d}s">${html}</${tag}>`

const photo = (key, cls = '') =>
  `<div class="photo photo--${key} ${cls}"><img src="assets/scenes/${key}.jpg" alt="" width="768" height="1344" decoding="async" draggable="false" /></div>`

// a picture that comes alive: the still sits underneath (it is also the clip's first and last frame, so the
// hand-over is invisible) and a short looping clip plays on top once the scene is on screen
const clip = (key, cls = '') =>
  `<div class="photo photo--clip photo--still ${cls}"><img src="assets/scenes/${key}.jpg" alt="" width="768" height="1360" decoding="async" draggable="false" /><video class="clip" data-src="assets/video/${key}.mp4" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video></div>`

/* ---------------------------------------------------------------- the scenes
   ms    = how long until the next scene starts
   enter = how this scene arrives: under (the old one wipes away on top of it), fade, slide
   exit  = how the old scene leaves when the next one arrives 'under' it: wipe, iris           */
function buildScenes() {
  const s = []

  // 1. the wax seal on the silk curtain: the poster behind the "Open" button; then the curtain slides away
  s.push({
    key: 'seal',
    label: 'The seal',
    ms: 750,
    exit: 'wipe',
    art: `${photo('seal', 'photo--still')}<i class="sheen" aria-hidden="true"></i>`,
    text: `<div class="sealwrap">${Art.seal()}</div>`,
  })

  // 2. Ganesha in a maple-leaf wreath, the gold light runs round it, then the shloka
  s.push({
    key: 'garden',
    label: 'Shree Ganeshaya Namah',
    ms: 7800,
    enter: 'under',
    art: `${photo('leaves', 'photo--sway')}`,
    text: `<div class="wreath">${Art.wreath(1.0, 3.0)}${Art.ganesha('ganesha')}</div>
      <div class="shl">
        ${Art.orn('orn--shl rv" style="--d:4.0s')}
        <p class="sh sh--1" lang="sa" style="--d:4.7s"><b>॥</b> ${e(F.shloka.line1)} <b>॥</b></p>
        <p class="sh sh--2" lang="sa" style="--d:6.1s">${e(F.shloka.line2)}</p>
      </div>`,
  })

  // 3. "Engagement Moment — Finally Wait is Over": the couple walk in under the flowers
  s.push({
    key: 'walk',
    label: 'Finally, the wait is over',
    ms: 6000,
    enter: 'fade',
    art: `${clip('walk')}`,
    text: `<div class="txt txt--walk">
        ${rv('eyebrow', 'Engagement Moment', 0.7)}
        <h2 class="fw" aria-label="Finally, the wait is over">${bl('', 'Finally', 1.2)}${bl('', 'Wait is', 2.1)}${bl('', 'Over', 3.0)}</h2>
        ${Art.orn('orn--walk rv" style="--d:3.9s')}
      </div>
      ${Art.butterfly('--x:8cqw;--y:56cqh;--dx:18cqw;--dy:-9cqh;--t:9s;--c:#f3a493')}
      ${Art.butterfly('--x:84cqw;--y:52cqh;--dx:-14cqw;--dy:-6cqh;--t:11s;--c:#f6b79d;--dl:-3s')}`,
  })

  // 4. the hands, the names, "are getting engaged": a long dissolve in, an iris closing out
  s.push({
    key: 'hands',
    label: `${F.bride.name} & ${F.groom.name} are getting engaged`,
    ms: 7000,
    enter: 'fade',
    exit: 'iris',
    art: `${clip('hands')}<div class="veil veil--hands" aria-hidden="true"></div>`,
    text: `${rv('mono', Art.monogram(), 0.8, 'div')}
      <div class="txt txt--hands">
        <h2 class="nm2" aria-label="${e(F.bride.name)} and ${e(F.groom.name)}">${bl('', e(F.bride.name), 1.3)}${bl('and', 'and', 2.0)}${bl('', e(F.groom.name), 2.5)}</h2>
        ${rv('eyebrow eyebrow--sm', 'Are getting', 3.5)}
        ${bl('engaged', 'Engaged', 4.1, 'p')}
        ${Art.orn('orn--hands rv" style="--d:5.0s')}
      </div>`,
  })

  // 5. "Save the Date": a golden ring draws itself round the words
  s.push({
    key: 'date',
    label: 'Save the date',
    ms: 6500,
    enter: 'under',
    art: `${photo('datecard')}<div class="veil veil--date" aria-hidden="true"></div>`,
    text: `<div class="ringwrap"><svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><circle class="ring__c ring__c--soft" cx="100" cy="100" r="92" pathLength="1"/><circle class="ring__c" cx="100" cy="100" r="92" pathLength="1"/></svg>
        <p class="std" aria-label="Save the date">${bl('', 'Save', 1.5)}${bl('', 'the', 2.4)}${bl('', 'Date', 3.2)}</p></div>
      <div class="stdate">${rv('stdate__day', `${e(F.weekday)}`, 4.3)}${rv('stdate__date', `${e(F.dateLine)}`, 4.8)}</div>
      ${Art.butterfly('--x:12cqw;--y:62cqh;--dx:16cqw;--dy:-12cqh;--t:10s;--c:#f2a090')}
      ${Art.butterfly('--x:82cqw;--y:44cqh;--dx:-12cqw;--dy:-5cqh;--t:12s;--c:#f6bb9f;--dl:-4s')}`,
  })

  // 6. the formal line: the couple walk hand in hand under a palace arch (slides in from the right)
  s.push({
    key: 'arch',
    label: 'You are cordially invited',
    ms: 8500,
    enter: 'slide',
    art: `${clip('arch')}<div class="veil veil--arch" aria-hidden="true"></div>`,
    text: `<div class="txt txt--arch">
        ${rv('plate', `<i aria-hidden="true"></i><span>${e(F.title)}</span><i aria-hidden="true"></i>`, 0.5, 'h1')}
        ${rv('eyebrow eyebrow--sm', 'You are cordially invited to the<br>engagement ceremony of', 1.3)}
        <h2 class="nm3" aria-label="${e(F.bride.name)} and ${e(F.groom.name)}">${bl('', e(F.bride.name), 2.3)}${bl('amp', '&amp;', 3.0)}${bl('', e(F.groom.name), 3.4)}</h2>
        ${Art.orn('orn--arch2 rv" style="--d:4.3s', true)}
        <div class="fam">
          ${rv('fam__lead', 'With the blessings of', 4.7)}
          <div class="fam__cols">
            ${rv('fam__col', `<b>${e(F.bride.surname)} Family</b><span>${e(F.brideParents)}</span>`, 5.2, 'div')}
            ${rv('fam__col', `<b>${e(F.groom.surname)} Family</b><span>${e(F.groomParents)}</span>`, 5.7, 'div')}
          </div>
        </div>
      </div>`,
  })

  // 7. the card: monogram, date, time and venue while the couple twirl; stays here
  s.push({
    key: 'final',
    label: 'See you there',
    ms: 0,
    enter: 'fade',
    art: `${clip('twirl')}<div class="veil veil--final" aria-hidden="true"></div>`,
    text: `${rv('mono mono--final', Art.monogram(), 0.7, 'div')}
      <div class="card">
        <div class="card__row card__row--date">${rv('', Art.icon('calendar'), 1.2, 'span')}
          ${rv('big', `${e(F.weekday)}<br>${e(F.dateLine)}`, 1.5)}</div>
        <div class="card__row">${rv('', Art.icon('clock'), 2.6, 'span')}
          ${rv('big', `${e(F.first.label)}<br>Onwards`, 2.9)}</div>
        ${Art.orn('orn--card rv" style="--d:3.9s')}
        <div class="card__row">${rv('', Art.icon('pin'), 4.4, 'span')}
          ${rv('big', `${e(F.venueLines[0])}${F.venueLines[1] ? `<br>${e(F.venueLines[1])}` : ''}`, 4.7)}</div>
        ${F.dinner ? rv('small', `Dinner at ${e(clockLabel(F.dinner.time))}`, 5.5) : ''}
      </div>`,
  })

  return s
}

/* ---------------------------------------------------------------- falling leaves, petals, light dust */
function particles() {
  const LEAF = ['#e8692b', '#d6401f', '#f2a33a', '#b8321c', '#e0702a']
  const leaves = Array.from({ length: 20 }, (_, i) => {
    const s = rand(3.2, 6.4)
    return `<i class="lf" style="--x:${rand(-4, 100).toFixed(1)}cqw;--s:${s.toFixed(1)}cqw;--t:${rand(7, 12).toFixed(1)}s;--dl:${(-rand(0, 12)).toFixed(1)}s;--sw:${rand(-22, 22).toFixed(0)}cqw;--r:${rand(0, 360).toFixed(0)}deg;--c:${LEAF[i % LEAF.length]}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#maple"/></svg></i>`
  }).join('')
  const PET = ['#f6b3b8', '#fbd6d0', '#f08a98', '#fff1e6']
  const petals = Array.from({ length: 18 }, (_, i) =>
    `<i class="pt" style="--x:${rand(0, 100).toFixed(1)}cqw;--s:${rand(1.6, 3).toFixed(1)}cqw;--t:${rand(6, 10).toFixed(1)}s;--dl:${(-rand(0, 10)).toFixed(1)}s;--sw:${rand(-14, 14).toFixed(0)}cqw;--c:${PET[i % PET.length]}"></i>`).join('')
  const dust = Array.from({ length: 26 }, () =>
    `<i class="ds" style="--x:${rand(2, 98).toFixed(1)}cqw;--y:${rand(4, 96).toFixed(1)}cqh;--s:${rand(0.6, 1.5).toFixed(1)}cqw;--t:${rand(2, 4.5).toFixed(1)}s;--dl:${(-rand(0, 4)).toFixed(1)}s"></i>`).join('')
  return `<div class="fxl fxl--leaves">${leaves}</div><div class="fxl fxl--petals">${petals}</div><div class="fxl fxl--dust">${dust}</div>`
}

/* ---------------------------------------------------------------- the player */
function init() {
  const stage = $('#stage')
  $('#defs').innerHTML = Art.defs()
  $('#fx').innerHTML = particles()

  const list = buildScenes()
  $('#film').innerHTML = list
    .map((sc, i) => `<section class="scene sc-${sc.key}" data-i="${i}" data-enter="${sc.enter || ''}" data-exit="${sc.exit || ''}" aria-label="${e(sc.label)}" aria-hidden="true"><div class="bg"></div>${sc.art}${sc.text}</section>`)
    .join('')
  $('#bars').innerHTML = list.map(() => '<span><i></i></span>').join('')

  const scenes = $$('.scene')
  scenes[0].classList.add('is-poster') // the seal sits there, waiting for the tap
  stage.dataset.scene = 'seal'
  const fills = $$('#bars i')
  const label = $('#label')
  const pauseBtn = $('#pause-btn')
  const music = createMusic(F.music, $('#sound-btn'))

  // ---- the looping clips: fetched a scene or two ahead, played only while their scene is on screen
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches // then the stills stay still
  const clipOf = (sc) => sc && sc.querySelector('video.clip')
  function warm(sc) {
    const v = clipOf(sc)
    if (!v || REDUCED || v.dataset.warm) return
    v.dataset.warm = '1'
    v.addEventListener('playing', () => v.classList.add('is-live'), { once: true })
    v.src = v.dataset.src
    v.load()
  }
  function playClip(sc) {
    const v = clipOf(sc)
    if (!v || REDUCED) return
    warm(sc)
    try {
      v.currentTime = 0
    } catch {
      /* not loaded yet: it starts from the beginning anyway */
    }
    v.play()?.catch(() => {})
  }
  const stopClip = (sc) => clipOf(sc)?.pause()
  warm(scenes.find(clipOf)) // the first clip starts downloading while the seal waits for the tap
  let index = -1
  let t0 = 0
  let elapsed = 0
  let paused = false
  let raf = 0
  let started = false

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
    const next = scenes[n]
    scenes.forEach((s) => {
      s.classList.remove('is-poster')
      if (s !== prev && s !== next) {
        s.classList.remove('is-on', 'is-out')
        s.style.zIndex = ''
        stopClip(s)
      }
    })
    const under = next.dataset.enter === 'under'
    if (prev && prev !== next) {
      // how the old scene leaves: it wipes/irises away on top of an 'under' scene, otherwise it just stays beneath the new one
      prev.dataset.out = under ? prev.dataset.exit || 'fade' : next.dataset.enter === 'slide' ? 'push' : 'hold'
      prev.style.zIndex = under ? 3 : 2
      prev.classList.add('is-out')
      clearTimeout(prev._t)
      prev._t = setTimeout(() => {
        prev.classList.remove('is-on', 'is-out')
        stopClip(prev)
      }, 1500)
      prev.setAttribute('aria-hidden', 'true')
    }
    index = n
    clearTimeout(next._t)
    next.classList.remove('is-on', 'is-out')
    void next.offsetWidth
    next.style.zIndex = under ? 1 : 3
    next.classList.add('is-on')
    next.setAttribute('aria-hidden', 'false')
    playClip(next)
    warm(scenes[n + 1])
    warm(scenes[n + 2])
    label.textContent = list[n].label
    stage.dataset.scene = list[n].key
    stage.classList.toggle('is-last', n === scenes.length - 1)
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
    const v = clipOf(scenes[index])
    if (v && !REDUCED) on ? v.pause() : v.play()?.catch(() => {})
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
    // start from the seal again, with the curtain closed
    scenes.forEach((s) => {
      s.classList.remove('is-on', 'is-out')
      s.style.zIndex = ''
    })
    index = -1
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

  // the closing buttons
  const maps = $('#act-maps')
  maps.href = F.venue.mapUrl
  $('#act-rsvp').href = F.telHref
  $('#act-wa').href = F.waHref
  $('#act-rsvp').setAttribute('aria-label', `Call ${F.phoneShown}`)
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init)
else init()
