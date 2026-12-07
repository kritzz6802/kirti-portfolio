/* =============================================================================
   Film invitation kit. Builds the whole page from `invitationData` (data.js) and
   plays the opening film each invitation supplies:

     FilmKit.start({
       opener:    { html, ms },                       // the film's drawing (inside the 360 x 640 box) and its length in ms
       families:  'gold' | 'ivory' | 'plain',         // tap-to-open jharokha doors (gold or ivory), or plain cards
       lights:    'diya' | 'lotus' | null,            // "Light the diyas" / "Bloom the lotuses"
       note:      'box' | 'letter' | null,            // the shagun box / the love letter
       shower:    { title, button, kind } | null,     // "Shower your blessings"
       layout:    'panels' | 'zigzag' | 'polaroid' | 'scroll',   // how the celebrations are laid out
       celTitle:  'The festivities',
       fx:        'gold' | 'petal',                   // the sparkle after a surprise is found
     })
   ========================================================================== */

'use strict'

const FilmKit = (() => {
  const D = invitationData
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

  /* ------------------------------------------------------------ dates */
  const parts = (iso) => iso.split('-').map(Number)
  const utcDay = (iso) => new Date(Date.UTC(...(([y, m, d]) => [y, m - 1, d])(parts(iso))))
  const longDate = (iso) => {
    const t = utcDay(iso)
    return `${WEEKDAYS[t.getUTCDay()]}, ${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]} ${t.getUTCFullYear()}`
  }
  const shortDay = (iso) => {
    const t = utcDay(iso)
    return `${WEEKDAYS[t.getUTCDay()]} ${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]}`
  }
  const clock = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number)
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
  }
  // a local calendar date + clock time in `utcOffset`, as a real instant
  const instant = (iso, hhmm) => {
    const [y, m, d] = parts(iso)
    const [h, mi] = hhmm.split(':').map(Number)
    const sign = D.utcOffset.startsWith('-') ? -1 : 1
    const [oh, om] = D.utcOffset.slice(1).split(':').map(Number)
    return new Date(Date.UTC(y, m - 1, d, h, mi) - sign * (oh * 60 + om) * 60000)
  }

  const bride = D.bride.name
  const groom = D.groom.name
  const digits = String(D.rsvp.phone).replace(/\D/g, '')
  const cc = String(D.rsvp.countryCode || '').replace(/\D/g, '')
  const telHref = `tel:+${cc}${digits}`
  const waBase = `https://wa.me/${cc}${digits}`
  const wedding = utcDay(D.wedding.date)

  /* ------------------------------------------------------------ small drawings */
  const DEFS = `<svg width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><defs>
    <radialGradient id="fk-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd37a" stop-opacity=".95"/><stop offset=".5" stop-color="#ffb347" stop-opacity=".35"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <radialGradient id="fk-pinkglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc2d4" stop-opacity=".9"/><stop offset=".55" stop-color="#ff9db8" stop-opacity=".3"/><stop offset="1" stop-color="#ff9db8" stop-opacity="0"/></radialGradient>
    <linearGradient id="fk-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc93"/><stop offset=".5" stop-color="#c8923a"/><stop offset="1" stop-color="#8a5a1c"/></linearGradient>
    <linearGradient id="fk-flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff8a1f"/><stop offset=".6" stop-color="#ffc83d"/><stop offset="1" stop-color="#fff4b0"/></linearGradient>
    <linearGradient id="fk-petal" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8789b"/><stop offset=".7" stop-color="#ffc0d3"/><stop offset="1" stop-color="#fff0f4"/></linearGradient>
  </defs></svg>`

  const diyaSvg = (i) => `<svg viewBox="0 0 60 80" aria-hidden="true">
      <circle class="glow" cx="30" cy="38" r="30" fill="url(#fk-glow)"/>
      <path class="flame" d="M30 54 C20 44 24 30 30 18 C36 30 40 44 30 54Z" fill="url(#fk-flame)"/>
      <path d="M30 51 C26 46 28 40 30 36 C32 40 34 46 30 51Z" fill="#fff6c8" opacity=".9"/>
      <path d="M8 54 Q30 84 52 54 Z" fill="url(#fk-brass)"/>
      <ellipse cx="30" cy="54" rx="22" ry="5.5" fill="#f3d58a"/>
      <ellipse cx="30" cy="54.6" rx="17" ry="3.6" fill="#7a4a14"/>
      <path d="M22 66 h16" stroke="#fff3c4" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`

  const lotusSvg = (i) => {
    const angles = [-66, -44, -22, 0, 22, 44, 66]
    const pet = angles
      .map((a) => `<path class="pet" style="--r:${a * 0.12}deg;--r2:${a}deg" d="M30 62 C16 48 21 24 30 12 C39 24 44 48 30 62Z" fill="url(#fk-petal)" stroke="#e58aa9" stroke-width=".6"/>`)
      .join('')
    return `<svg viewBox="0 0 60 80" aria-hidden="true">
      <ellipse cx="30" cy="66" rx="26" ry="8" fill="#2f6f5a" opacity=".85"/>
      <circle class="glow" cx="30" cy="40" r="30" fill="url(#fk-pinkglow)"/>
      <g class="petals">${pet}</g>
      <ellipse cx="30" cy="62" rx="5" ry="2.6" fill="#f1c24a"/>
    </svg>`
  }

  /* ------------------------------------------------------------ the page */
  const art = (photo, key) => (photo ? `<img src="${esc(photo)}" alt="" loading="lazy">` : FilmScenes.art(key))

  function page(cfg) {
    const celebs = D.celebrations
    const mapUrl = D.venue.mapUrl

    // the schedule: one list if `orderOfDay` is given, otherwise every function's times, day by day
    const groups = []
    if (D.orderOfDay && D.orderOfDay.length) groups.push({ items: D.orderOfDay })
    else {
      celebs.forEach((c) => {
        let g = groups.find((x) => x.date === c.date)
        if (!g) groups.push((g = { date: c.date, items: [] }))
        c.times.forEach((t) => g.items.push({ time: t.time, label: t.label }))
      })
      groups.forEach((g) => g.items.sort((a, b) => a.time.localeCompare(b.time)))
    }

    const door = (who) =>
      cfg.families === 'plain'
        ? ''
        : `<button type="button" class="door door--${cfg.families}" aria-expanded="false" aria-label="Open the window to meet ${esc(who)}"><span class="leaf"></span><span class="leaf"></span><span class="tag">Tap to open</span></button>`
    const famCard = (who, line) => `<div class="card fcard">${door(who)}<b>${esc(who)}</b><span>${esc(line)}</span></div>`

    const lights =
      cfg.lights === 'diya'
        ? { title: 'Light the diyas', sub: 'Tap each diya to light it', all: 'Light all', end: 'The palace glows for you', svg: diyaSvg }
        : cfg.lights === 'lotus'
          ? { title: 'Bloom the lotuses', sub: 'Tap each lotus to make it bloom', all: 'Bloom all', end: 'The lake blooms for you', svg: lotusSvg }
          : null

    const note =
      cfg.note === 'box'
        ? { kicker: 'The shagun box', sub: 'Tap the royal box to open it', cls: 'chest' }
        : cfg.note === 'letter'
          ? { kicker: 'A love letter', sub: 'Tap the letter to open it', cls: 'letter' }
          : null

    /* ---- celebrations: the four layouts */
    const cText = (c) => `<b class="c-d">${esc(longDate(c.date))}</b>
      ${c.times.map((t) => `<span class="c-t">${clock(t.time)}<small>${esc(t.label)}</small></span>`).join('')}
      <span class="c-v">${esc(D.venue.name)}</span>${c.dress ? `<span class="c-dr">Dress code: ${esc(c.dress)}</span>` : ''}
      <a class="c-a" href="${esc(mapUrl)}" target="_blank" rel="noopener">Directions</a>`
    const head = (cls) => `<section class="sec ${cls || ''} rv"><p class="eyebrow">Celebrations</p><h2 class="title">${esc(cfg.celTitle || 'The festivities')}</h2>`
    let cels = ''
    if (cfg.layout === 'panels') {
      cels =
        `<section class="sec cel-head rv"><p class="eyebrow">Celebrations</p><h2 class="title">${esc(cfg.celTitle || 'The festivities')}</h2></section>` +
        celebs
          .map(
            (c, i) => `<section class="sec cp rv"><div class="cp__m">${art(c.photo, c.key)}</div>
              <div class="cp__t"><span class="c-k">${String(i + 1).padStart(2, '0')}</span><span class="c-n">${esc(c.name)}</span>${cText(c)}</div></section>`,
          )
          .join('')
    } else if (cfg.layout === 'zigzag') {
      cels =
        head('zz') +
        `<ol class="zl">${celebs
          .map(
            (c, i) => `<li class="${i % 2 ? 'r' : 'l'}"><div class="zl__i">${art(c.photo, c.key)}</div><div class="zl__t"><span class="c-n">${esc(c.name)}</span>${cText(c)}</div></li>`,
          )
          .join('')}</ol></section>`
    } else if (cfg.layout === 'polaroid') {
      cels =
        head('pl') +
        `<div class="pls">${celebs.map((c) => `<article class="pc"><div class="pc__m">${art(c.photo, c.key)}</div><span class="c-n">${esc(c.name)}</span>${cText(c)}</article>`).join('')}</div></section>`
    } else {
      cels =
        head('sr') +
        `<div class="scs">${celebs
          .map((c) => `<article class="sc"><div class="sc__m">${art(c.photo, c.key)}</div><span class="c-n">${esc(c.name)}</span><i class="c-rule"></i>${cText(c)}</article>`)
          .join('')}</div></section>`
    }

    /* ---- optional sections that stay out until their details are given in data.js */
    const dc = typeof D.dressCode === 'string' ? { text: D.dressCode } : D.dressCode || {}
    const dress =
      dc.text || (dc.palette && dc.palette.length) || dc.avoid
        ? `<section class="sec rv"><p class="eyebrow">Dress code</p><h2 class="title">What to wear</h2>
            ${dc.text ? `<p class="msg msg--plain">${esc(dc.text)}</p>` : ''}
            ${dc.palette && dc.palette.length ? `<div class="pal" role="list">${dc.palette.map((p) => `<span role="listitem" class="sw" style="background:${esc(p.color)}" title="${esc(p.name || '')}"></span>`).join('')}</div>` : ''}
            ${dc.avoid ? `<p class="avoid">🚫 ${esc(dc.avoid)}</p>` : ''}</section>`
        : ''
    const gk = (D.goodToKnow || [])
      .map((g) => `<div class="card">${g.icon ? `<span class="ic" aria-hidden="true">${esc(g.icon)}</span>` : ''}<b>${esc(g.title)}</b><p>${esc(g.text)}</p></div>`)
      .join('')

    const shower = cfg.shower
    const signed = `The ${D.families}`

    return `
    ${DEFS}
    <div class="grain" id="grain" aria-hidden="true"></div>
    <div class="shell" id="shell">
      <button class="mus" id="mus" type="button" aria-pressed="false" aria-label="Music on/off"><span class="bars"><i></i><i></i><i></i><i></i></span></button>
      <audio id="music" loop preload="none" src="${esc(D.music.src)}"></audio>

      <header class="hero" id="hero" aria-label="Wedding invitation of ${esc(bride)} and ${esc(groom)}">
        <div class="hero__art" id="art"><div class="op-box" id="opbox">${cfg.opener.html}
        <div class="hero__veil"></div>
        <div class="hero__txt" aria-live="polite">
          <span class="kick" style="--i:0">Shubh Vivah</span>
          <span class="nm" style="--i:1">${esc(bride)}</span>
          <span class="par" style="--i:2">Daughter of ${esc(D.brideParents)}</span>
          <span class="amp" style="--i:3">&amp;</span>
          <span class="nm" style="--i:4">${esc(groom)}</span>
          <span class="par" style="--i:5">Son of ${esc(D.groomParents)}</span>
          <span class="when" style="--i:6">${esc(longDate(D.wedding.date))} · ${esc(D.venue.name)}</span>
        </div></div></div>
        <div class="hero__open"><button class="open-btn" id="open" type="button" aria-label="Open the invitation"><span class="ring" aria-hidden="true"><span></span></span><span class="t">Tap to open</span></button></div>
        <div class="hero__scroll" aria-hidden="true">Scroll<i>⌄</i></div>
      </header>
      <div class="bridge" aria-hidden="true"></div>

      <main id="main" class="pg">
        <section class="sec intro rv">
          <p class="msg">${esc(D.message)}</p>
          <p class="love">With love from The ${esc(D.families)}</p>
        </section>

        <section class="sec rv" id="std">
          <p class="eyebrow">Save the date</p>
          <h2 class="title">The big day</h2>
          <div class="sdc" id="stdbox">
            <div class="sdc__in">
              <div class="sd"><b>${wedding.getUTCDate()}</b><small>${MONTHS[wedding.getUTCMonth()]}</small></div>
              <div class="sd mid"><b>${wedding.getUTCFullYear()}</b><small>${WEEKDAYS[wedding.getUTCDay()]}</small></div>
            </div>
            <canvas id="scratch" tabindex="0" aria-label="Scratch to see the date"></canvas>
          </div>
          <p class="std__hint" id="stdhint">✦ Scratch with your finger to see the date ✦</p>
        </section>

        ${
          lights
            ? `<section class="sec rv dx" id="blessing" data-dx="bless">
          <p class="eyebrow">Shubh aarambh</p>
          <h2 class="title">${lights.title}</h2>
          <div class="lights" id="lights">${[0, 1, 2].map((i) => `<button class="light" type="button" aria-pressed="false" aria-label="${lights.sub}: ${i + 1} of 3">${lights.svg(i)}</button>`).join('')}</div>
          <p class="hint">${lights.sub}</p><button class="linkbtn" id="lightall" type="button">${lights.all}</button>
          <div class="msgbox" aria-live="polite" id="lightsmsg"><p>May this sacred union be blessed with love, laughter and a lifetime of togetherness.</p><b>${lights.end}</b></div>
        </section>`
            : ''
        }

        <section class="sec rv" id="count">
          <p class="eyebrow">Counting the days</p>
          <h2 class="title">Till the wedding</h2>
          <div class="cd" id="cd" role="timer" aria-live="off"><div><b data-u="d">0</b><small>Days</small></div><div><b data-u="h">0</b><small>Hours</small></div><div><b data-u="m">0</b><small>Minutes</small></div><div><b data-u="s">0</b><small>Seconds</small></div></div>
          <button class="btn" id="addcal" type="button">＋ Add to calendar</button>
        </section>

        <section class="sec rv" id="families" ${cfg.families !== 'plain' ? 'data-dx="fam"' : ''}>
          <p class="eyebrow">The families</p>
          <h2 class="title">Our families</h2>
          <div class="fam">${famCard(bride, 'Daughter of ' + D.brideParents)}${famCard(groom, 'Son of ' + D.groomParents)}</div>
          ${cfg.families !== 'plain' ? '<p class="hint">Tap the windows to meet the families</p>' : ''}
        </section>

        <section class="sec rv">
          <p class="eyebrow">Order of the day</p>
          <h2 class="title">Order of the day</h2>
          <ol class="tl">${groups
            .map(
              (g) =>
                (g.date ? `<li class="tl-day"><span>${esc(shortDay(g.date))}</span></li>` : '') +
                g.items
                  .map((it) => `<li><span class="tl-t">${clock(it.time)}</span><span class="tl-dot" aria-hidden="true"></span><div class="tl-c"><b>${esc(it.label)}</b>${it.note ? `<span>${esc(it.note)}</span>` : ''}</div></li>`)
                  .join(''),
            )
            .join('')}</ol>
        </section>

        ${cels}

        <section class="sec venue rv">
          <p class="eyebrow">The venue</p>
          <h2 class="title">Where we celebrate</h2>
          <div class="venue__art">${art(D.venue.photo, 'venue')}</div>
          <div class="venue__n">${esc(D.venue.name)}</div>
          ${D.venue.line ? `<div class="venue__a">${esc(D.venue.line)}</div>` : ''}
          <a class="btn" href="${esc(mapUrl)}" target="_blank" rel="noopener">Get directions</a>
        </section>

        ${dress}

        ${
          note
            ? `<section class="sec rv dx" id="notesec" data-dx="box">
          <p class="eyebrow">${note.kicker}</p>
          <h2 class="title">A note from the family</h2>
          <button class="chestbtn ${note.cls}" id="note" type="button" aria-expanded="false" aria-label="${note.sub}"><span class="shine"></span><span class="base"></span><span class="lid"></span><span class="lock"></span></button>
          <p class="hint">${note.sub}</p>
          <div class="msgbox" aria-live="polite"><p>${esc(D.note)}</p><b>${esc(signed)}</b></div>
        </section>`
            : ''
        }

        ${gk ? `<section class="sec rv"><p class="eyebrow">Good to know</p><h2 class="title">Good to know</h2><div class="info">${gk}</div></section>` : ''}

        <section class="sec rv" id="rsvp">
          <p class="eyebrow">RSVP</p>
          <h2 class="title">Will you be joining us?</h2>
          ${D.rsvp.replyBy ? `<p class="muted">Kindly reply by ${esc(D.rsvp.replyBy)}</p>` : ''}
          <form class="rsvp card" id="rsvpform" novalidate autocomplete="off">
            <label for="rname">Your name</label><input id="rname" type="text" maxlength="80" required autocomplete="name" />
            <div class="seg" role="radiogroup" aria-label="Coming or not">
              <label><input type="radio" name="reply" value="Joyfully accept" checked /><span>Joyfully accept 🙏</span></label>
              <label><input type="radio" name="reply" value="Regretfully decline" /><span>Regretfully decline</span></label>
            </div>
            <div class="if-yes" id="ifyes">
              <label for="rpeople">Total number of people</label><input id="rpeople" type="number" min="1" max="50" value="2" inputmode="numeric" />
              <label for="rkids">Of these, children (under 12)</label><input id="rkids" type="number" min="0" max="20" value="0" inputmode="numeric" />
              <label>Which events will you attend</label>
              <div class="checks">${celebs.map((c) => `<label><input type="checkbox" name="ev" value="${esc(c.name)}" checked /> ${esc(c.name)}</label>`).join('')}</div>
              <label>Food</label>
              <div class="checks"><label><input type="radio" name="food" value="Veg" checked /> Veg</label><label><input type="radio" name="food" value="Jain" /> Jain</label><label><input type="radio" name="food" value="Any" /> Any</label></div>
              <label for="rsong">Which song will get you dancing? 💃</label><input id="rsong" type="text" maxlength="120" />
            </div>
            <label for="rphone">Mobile (optional)</label><input id="rphone" type="tel" maxlength="15" autocomplete="tel" />
            <label for="rnote">Your wishes (optional)</label><textarea id="rnote" rows="3" maxlength="400"></textarea>
            <button class="btn btn--solid" type="submit">Send reply on WhatsApp</button>
            <p class="rsvp-msg" id="rsvpmsg" aria-live="polite"></p>
          </form>
        </section>

        <section class="sec rv contact">
          <p class="eyebrow">Contact</p>
          <h2 class="title">For any information</h2>
          ${D.contactName ? `<p class="love">${esc(D.contactName)}</p>` : ''}
          <p class="muted">${esc(D.rsvp.label || 'RSVP and enquiries')}</p>
          <div class="row"><a class="btn" href="${telHref}">Call</a><a class="btn btn--solid" href="${waBase}" target="_blank" rel="noopener">WhatsApp</a></div>
        </section>

        ${
          shower
            ? `<section class="sec rv dx" id="showersec" data-dx="shower">
          <p class="eyebrow">Before you go</p>
          <h2 class="title">${esc(shower.title)}</h2>
          <p class="hint">Tap as many times as you like</p>
          <button class="btn" id="shower" type="button">${esc(shower.button)}</button>
          <p class="count" id="showercount" aria-live="polite"></p>
        </section>`
            : ''
        }
      </main>

      <footer class="foot"><div class="nm">${esc(bride)} &amp; ${esc(groom)}</div><small>${esc(longDate(D.wedding.date))}</small><small style="margin-top:14px">With the blessings of the ${esc(D.families)}</small></footer>
      <button class="pill" id="pill" type="button" aria-label="Go to the next surprise"></button>
    </div>`
  }

  /* ------------------------------------------------------------ behaviour */
  function start(cfg) {
    const app = document.getElementById('app')
    app.innerHTML = page(cfg)
    const shell = $('#shell')
    const audio = $('#music')
    const musBtn = $('#mus')
    let opened = false

    paperGrain()

    // music: starts on the first tap, can be switched off
    audio.volume = D.music.volume ?? 0.6
    const setPlaying = (on) => musBtn.setAttribute('aria-pressed', on ? 'true' : 'false')
    musBtn.addEventListener('click', () => {
      if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {})
      else {
        audio.pause()
        setPlaying(false)
      }
    })

    // the opening film: the names rise when it ends, scrolling unlocks a moment later
    const finish = () => {
      if (shell.classList.contains('is-done')) return
      shell.classList.add('is-done')
      setTimeout(() => document.body.classList.remove('locked'), reduced() ? 0 : 900)
    }
    $('#open').addEventListener('click', () => {
      if (opened) return
      opened = true
      shell.classList.add('is-open', 'is-playing')
      audio.play().then(() => setPlaying(true)).catch(() => {})
      const skip = document.createElement('button')
      skip.className = 'skipbtn'
      skip.type = 'button'
      skip.textContent = 'Skip'
      skip.addEventListener('click', () => {
        shell.classList.add('is-skipped')
        finish()
        skip.remove()
      })
      $('#hero').appendChild(skip)
      setTimeout(() => skip.classList.add('is-on'), 1500)
      const ms = reduced() ? 80 : cfg.opener.ms
      setTimeout(() => {
        finish()
        skip.remove()
      }, ms)
    })

    // each section fades in as it scrolls into view
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
    )
    $$('.rv').forEach((el) => io.observe(el))

    scratchCard()
    countdown()
    calendar()
    surprises(cfg)
    rsvp()
  }

  // a faint paper grain over the page, drawn once on a small canvas and repeated
  function paperGrain() {
    const c = document.createElement('canvas')
    c.width = c.height = 120
    const x = c.getContext('2d')
    const d = x.createImageData(120, 120)
    for (let i = 0; i < d.data.length; i += 4) {
      const v = 200 + Math.random() * 55
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v
      d.data[i + 3] = 60 + Math.random() * 60
    }
    x.putImageData(d, 0, 0)
    $('#grain').style.backgroundImage = `url(${c.toDataURL()})`
  }

  /* ------------------------------------------------------------ scratch card */
  function scratchCard() {
    const box = $('#stdbox')
    const cv = $('#scratch')
    const ctx = cv.getContext('2d', { willReadFrequently: true })
    let W = 0
    let H = 0
    let drawing = false
    let moves = 0
    let done = false

    const paint = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = Math.round(box.clientWidth)
      H = Math.round(box.clientHeight)
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      const g = ctx.createLinearGradient(0, 0, W, H)
      g.addColorStop(0, '#f1d58a')
      g.addColorStop(0.35, '#c99a45')
      g.addColorStop(0.6, '#f3dc9c')
      g.addColorStop(1, '#a87a2c')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, W, H)
      ctx.strokeStyle = 'rgba(255,255,255,.28)'
      ctx.lineWidth = 1
      for (let x = -H; x < W; x += 14) {
        ctx.beginPath()
        ctx.moveTo(x, H)
        ctx.lineTo(x + H, 0)
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(90,50,10,.55)'
      ctx.textAlign = 'center'
      ctx.font = `600 13px Cinzel, serif`
      ctx.fillText('SCRATCH HERE', W / 2, H / 2 - 2)
      ctx.font = `26px serif`
      ctx.fillText('✦', W / 2, H / 2 + 32)
    }

    const clear = () => {
      if (done) return
      done = true
      box.classList.add('is-clear')
      $('#stdhint').textContent = 'See you on this day 🙏'
    }
    const coverage = () => {
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data
      let hit = 0
      let n = 0
      const step = 4 * 11
      for (let i = 3; i < d.length; i += step) {
        n++
        if (d[i] < 40) hit++
      }
      return hit / n
    }
    const at = (e) => {
      const r = cv.getBoundingClientRect()
      return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]
    }
    const scratch = (e) => {
      const [x, y] = at(e)
      ctx.globalCompositeOperation = 'destination-out'
      ctx.beginPath()
      ctx.arc(x, y, 22, 0, Math.PI * 2)
      ctx.fill()
      if (++moves % 8 === 0 && coverage() > 0.5) clear()
    }
    cv.addEventListener('pointerdown', (e) => {
      drawing = true
      try {
        cv.setPointerCapture(e.pointerId)
      } catch {}
      scratch(e)
    })
    cv.addEventListener('pointermove', (e) => drawing && scratch(e))
    const up = () => {
      drawing = false
      if (!done && coverage() > 0.5) clear()
    }
    cv.addEventListener('pointerup', up)
    cv.addEventListener('pointercancel', up)
    cv.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), clear()))
    paint()
  }

  /* ------------------------------------------------------------ countdown + calendar */
  function countdown() {
    const target = instant(D.wedding.date, D.wedding.time).getTime()
    const el = { d: $('[data-u=d]'), h: $('[data-u=h]'), m: $('[data-u=m]'), s: $('[data-u=s]') }
    const tick = () => {
      let t = Math.max(0, Math.floor((target - Date.now()) / 1000))
      const d = Math.floor(t / 86400)
      t -= d * 86400
      const h = Math.floor(t / 3600)
      t -= h * 3600
      const m = Math.floor(t / 60)
      el.d.textContent = d
      el.h.textContent = h
      el.m.textContent = m
      el.s.textContent = t - m * 60
    }
    tick()
    setInterval(tick, 1000)
  }

  function calendar() {
    $('#addcal').addEventListener('click', () => {
      const z = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
      const ics = (s) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
      const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kirti and Dharmil//Wedding//EN', 'CALSCALE:GREGORIAN']
      D.celebrations.forEach((c, i) => {
        const first = c.times[0].time
        const last = c.times[c.times.length - 1].time
        const start = instant(c.date, first)
        const end = new Date(instant(c.date, last).getTime() + 60 * 60000)
        lines.push(
          'BEGIN:VEVENT',
          `UID:${i}-${c.date}@kirti-dharmil-wedding`,
          `DTSTAMP:${z(new Date())}`,
          `DTSTART:${z(start)}`,
          `DTEND:${z(end)}`,
          `SUMMARY:${ics(`${c.name} · ${bride} & ${groom}`)}`,
          `LOCATION:${ics(D.venue.name)}`,
          `DESCRIPTION:${ics(c.times.map((t) => `${clock(t.time)} ${t.label}`).join('\n') + '\n' + D.venue.mapUrl)}`,
          'END:VEVENT',
        )
      })
      lines.push('END:VCALENDAR')
      const a = document.createElement('a')
      a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }))
      a.download = `${bride}-${groom}-wedding.ics`
      document.body.appendChild(a)
      a.click()
      a.remove()
    })
  }

  /* ------------------------------------------------------------ the surprises: diyas / lotuses, doors, the note, the shower */
  function surprises(cfg) {
    const key = 'dx:' + location.pathname
    let seen = {}
    try {
      seen = JSON.parse(sessionStorage.getItem(key) || '{}')
    } catch {}
    const items = $$('[data-dx]')
    const pill = $('#pill')
    const save = () => {
      try {
        sessionStorage.setItem(key, JSON.stringify(seen))
      } catch {}
    }
    const found = () => Object.values(seen).filter(Boolean).length
    const label = () => {
      const n = found()
      pill.innerHTML = n >= items.length ? `✦ <b>All ${items.length}</b> surprises found` : `✦ <b>${n} of ${items.length}</b> surprises found · next ›`
    }
    const mark = (id) => {
      if (!seen[id]) {
        seen[id] = 1
        save()
        label()
      }
    }
    const buzz = () => {
      try {
        navigator.vibrate && navigator.vibrate(12)
      } catch {}
    }

    // sparkles or petals that drift across the screen
    const fx = (kind, n) => {
      if (reduced()) return
      const box = document.createElement('div')
      box.className = 'fxl'
      document.body.appendChild(box)
      const cols = kind === 'petal' ? ['#f2b8c3', '#eba2b1', '#f7cfd6', '#e48a9c'] : ['#f5c542', '#e8a33d', '#d1a756', '#f0d27a', '#c0566e']
      for (let i = 0; i < n; i++) {
        const e = document.createElement('i')
        if (kind === 'gold' && i % 3) e.className = 'g'
        else e.style.background = cols[i % cols.length]
        e.style.left = Math.random() * 100 + '%'
        e.style.setProperty('--dx', Math.random() * 120 - 60 + 'px')
        e.style.animationDuration = 2.6 + Math.random() * 2.4 + 's'
        e.style.animationDelay = Math.random() * 0.8 + 's'
        box.appendChild(e)
      }
      setTimeout(() => box.remove(), 6200)
    }
    const kind = cfg.fx || 'gold'

    // 1. diyas / lotuses
    if (cfg.lights) {
      const sec = $('#blessing')
      const row = $('#lights')
      const os = $$('.light', row)
      const check = () => {
        if (os.every((o) => o.classList.contains('is-on'))) {
          row.classList.add('is-all')
          sec.classList.add('open')
          mark('bless')
          fx(kind, 26)
        }
      }
      const on = (o) => {
        o.classList.add('is-on')
        o.setAttribute('aria-pressed', 'true')
      }
      os.forEach((o) =>
        o.addEventListener('click', () => {
          if (o.classList.contains('is-on')) return
          on(o)
          buzz()
          check()
        }),
      )
      $('#lightall').addEventListener('click', () => {
        os.forEach(on)
        check()
      })
      if (seen.bless) {
        os.forEach(on)
        row.classList.add('is-all')
        sec.classList.add('open')
      }
    }

    // 2. the doors over the family cards
    const doors = $$('.door')
    doors.forEach((d) => {
      d.addEventListener('click', () => {
        d.classList.add('open')
        d.setAttribute('aria-expanded', 'true')
        buzz()
        if (doors.every((x) => x.classList.contains('open'))) mark('fam')
      })
      if (seen.fam) d.classList.add('open')
    })

    // 3. the shagun box / love letter
    if (cfg.note) {
      const sec = $('#notesec')
      const b = $('#note')
      b.addEventListener('click', () => {
        if (b.classList.contains('on')) return
        b.classList.add('on')
        b.setAttribute('aria-expanded', 'true')
        buzz()
        setTimeout(() => sec.classList.add('open'), 450)
        mark('box')
        fx(kind, 18)
      })
      if (seen.box) {
        b.classList.add('on')
        sec.classList.add('open')
      }
    }

    // 4. shower blessings
    if (cfg.shower) {
      let n = 0
      $('#shower').addEventListener('click', () => {
        n++
        buzz()
        fx(cfg.shower.kind || kind, 40)
        mark('shower')
        $('#showercount').textContent = n === 1 ? 'Your blessings are on their way to the couple ✦' : `You sent blessings ${n} times ✦`
      })
    }

    // the pill: appears once the first surprise is near, jumps to the next one not yet found
    if (items.length) {
      label()
      pill.addEventListener('click', () => {
        const next = items.find((i) => !seen[i.dataset.dx]) || items[0]
        next.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' })
      })
      const first = items[0]
      window.addEventListener(
        'scroll',
        () => {
          const r = first.getBoundingClientRect()
          pill.classList.toggle('show', r.top < innerHeight * 1.2 && window.scrollY > 200)
        },
        { passive: true },
      )
    } else pill.remove()
  }

  /* ------------------------------------------------------------ RSVP */
  function rsvp() {
    const f = $('#rsvpform')
    const yes = $('#ifyes')
    $$('input[name=reply]', f).forEach((r) => r.addEventListener('change', () => (yes.hidden = $('input[name=reply]:checked', f).value !== 'Joyfully accept')))
    f.addEventListener('submit', (e) => {
      e.preventDefault()
      const name = $('#rname').value.trim()
      const out = $('#rsvpmsg')
      if (!name) {
        out.textContent = 'Please tell us your name.'
        $('#rname').focus()
        return
      }
      const reply = $('input[name=reply]:checked', f).value
      const coming = reply === 'Joyfully accept'
      const events = $$('input[name=ev]:checked', f).map((i) => i.value)
      const song = $('#rsong').value.trim()
      const phone = $('#rphone').value.trim()
      const note = $('#rnote').value.trim()
      const msg = [
        `Namaste! RSVP for ${bride} & ${groom}'s wedding`,
        `Name: ${name}`,
        `Reply: ${reply}`,
        coming ? `People: ${$('#rpeople').value} (children: ${$('#rkids').value})` : '',
        coming && events.length ? `Events: ${events.join(', ')}` : '',
        coming ? `Food: ${$('input[name=food]:checked', f).value}` : '',
        coming && song ? `Song to dance to: ${song}` : '',
        phone ? `Mobile: ${phone}` : '',
        note ? `Wishes: ${note}` : '',
      ]
        .filter(Boolean)
        .join('\n')
      out.textContent = 'Opening WhatsApp with your reply…'
      window.open(`${waBase}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    })
  }

  return { start }
})()
