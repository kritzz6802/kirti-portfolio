/* =============================================================================
   Engagement invitation content and shared helpers (date, music).
   Edit `invitationData`; the page reads everything from it.
   ========================================================================== */

'use strict'

const invitationData = {
  bride: { name: 'Kirti', surname: 'Koyani' },
  groom: { name: 'Dharmil', surname: 'Jarsaniya' },

  // The name of the invitation (shown highlighted in scene 6) and the two sets of parents, mother first, as written on the wedding card
  title: 'Engagement Invitation',
  brideParents: 'Mrs. Dimpalben & Kishorbhai Koyani',
  groomParents: 'Mrs. Naynaben & Manojbhai Jarsaniya',

  // The Ganesh shloka (Vakratunda Mahakaya) that opens the film, as two lines
  shloka: {
    line1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ',
    line2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा',
  },

  // The engagement day. The first event is the one shown as "onwards" on the card.
  date: '2027-01-31',
  events: [
    { time: '18:00', en: 'Engagement Ceremony' },
    { time: '19:00', en: 'Dinner' },
  ],

  venue: {
    name: 'Jagani Patel Samaj',
    mapUrl: 'https://maps.app.goo.gl/uUMVcsu22qLZTh8n6',
  },

  rsvp: { phone: '9724367532', countryCode: '91' },

  music: {
    src: 'assets/audio/wedding-loop.mp3', // the shared original loop; swap in your own file here
    volume: 0.6,
  },
}

/* ---------------------------------------------------------------- helpers */
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const rand = (a, b) => a + Math.random() * (b - a)

// Calendar dates are read as UTC parts, so no local timezone can shift them
function parseDay(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

// "18:00" -> "6:00 P.M."
function clockLabel(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'P.M.' : 'A.M.'}`
}

function ordinal(n) {
  const v = n % 100
  if (v >= 11 && v <= 13) return 'th'
  return { 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th'
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

// Everything a page displays, derived once from invitationData
function buildFields(d = invitationData) {
  const dt = parseDay(d.date)
  const day = dt.getUTCDate()
  const digits = String(d.rsvp.phone).replace(/\D/g, '')
  const cc = String(d.rsvp.countryCode || '').replace(/\D/g, '')
  const words = d.venue.name.split(' ')
  return {
    ...d,
    weekday: WEEKDAYS[dt.getUTCDay()],
    dateLine: `${day}${ordinal(day)} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`,
    first: { ...d.events[0], label: clockLabel(d.events[0].time) },
    dinner: d.events.find((ev) => /dinner/i.test(ev.en)),
    // the venue name is shown on two lines: all words but the last, then the last
    venueLines: words.length > 1 ? [words.slice(0, -1).join(' '), words[words.length - 1]] : [d.venue.name, ''],
    phoneShown: digits.length === 10 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits,
    telHref: `tel:+${cc}${digits}`,
    waHref: `https://wa.me/${cc}${digits}?text=${encodeURIComponent(`Namaste! RSVP for ${d.bride.name} & ${d.groom.name}'s engagement: `)}`,
  }
}

/* ---------------------------------------------------------------- Ganesha line art (100 x 110) */
const GANESHA_PATHS = [
  'M40 24 L42 13 L46 15 L50 4 L54 15 L58 13 L60 24', 'M37 27 Q50 20 63 27',
  'M38 28 C33 35 33 45 40 52', 'M62 28 C67 35 67 45 60 52',
  'M37 30 C22 23 9 35 13 51 C16 63 29 66 37 56', 'M63 30 C78 23 91 35 87 51 C84 63 71 66 63 56',
  'M30 38 C24 40 22 48 27 53', 'M70 38 C76 40 78 48 73 53',
  'M42 38 Q45 35 48 38', 'M52 38 Q55 35 58 38', 'M50 28 L50 34',
  'M46 42 C44 56 46 70 54 79 C60 85 69 83 70 75 C71 70 66 68 64 72',
  'M54 42 C54 54 55 64 59 70 C62 74 64 74 65 72', 'M58 52 L66 57 L60 59',
  'M28 102 Q39 90 50 102 Q61 90 72 102', 'M24 106 H76',
]

/* ---------------------------------------------------------------- music
   Starts from a tap (browsers block autoplay with sound). The button is only
   shown once the track has actually loaded, so it is never a dead control. */
function createMusic(cfg, button, onState = () => {}) {
  const state = { ok: false, on: false, wanted: false, revealed: false, raf: 0 }
  if (!cfg || !cfg.src) return { start() {}, restart() {}, reveal() {}, get on() { return false } }
  const audio = new Audio()
  audio.loop = true
  audio.preload = 'auto'
  audio.volume = 0
  audio.addEventListener('canplay', () => {
    state.ok = true
    if (state.revealed) button.hidden = false
  }, { once: true })
  audio.addEventListener('error', () => {
    state.ok = false
    button.hidden = true
  })
  audio.src = cfg.src

  function fadeTo(target, ms, then) {
    cancelAnimationFrame(state.raf)
    const from = audio.volume
    const t0 = performance.now()
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms)
      audio.volume = Math.max(0, Math.min(1, from + (target - from) * k))
      if (k < 1) state.raf = requestAnimationFrame(step)
      else if (then) then()
    }
    state.raf = requestAnimationFrame(step)
  }

  function setOn(on) {
    state.on = on
    button.setAttribute('aria-pressed', String(on))
    onState(on)
    if (on) {
      audio.play().then(() => fadeTo(cfg.volume ?? 0.6, 1600)).catch(() => {
        state.on = false
        button.setAttribute('aria-pressed', 'false')
        onState(false)
      })
    } else {
      fadeTo(0, 700, () => audio.pause())
    }
  }

  button.addEventListener('click', (e) => {
    e.stopPropagation()
    state.wanted = !state.on
    setOn(!state.on)
  })
  document.addEventListener('visibilitychange', () => {
    if (!state.on) return
    if (document.hidden) audio.pause()
    else audio.play().catch(() => {})
  })

  return {
    start() {
      state.wanted = true
      setOn(true)
    },
    restart() {
      if (!state.wanted) return
      audio.currentTime = 0
      audio.volume = 0
      setOn(true)
    },
    reveal() {
      state.revealed = true
      if (state.ok) button.hidden = false
    },
    get on() {
      return state.on
    },
  }
}
