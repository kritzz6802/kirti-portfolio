/* =============================================================================
   Invitation content and shared helpers (dates, music, countdown).
   Edit `invitationData`; the page reads everything from it.
   Wording is Gujarati (gu) + English (en). Have a Gujarati speaker proofread
   the spellings of names before the invitation is sent out.
   ========================================================================== */

'use strict'

const invitationData = {
  bride: { name: 'Kirti', surname: 'Koyani', gu: 'કીર્તિ' },
  groom: { name: 'Dharmil', surname: 'Jarsaniya', gu: 'ધર્મિલ' },

  blessing: {
    gu: 'શ્રી ગણેશાય નમઃ',
    en: 'Shree Ganeshaya Namah',
    guLine: 'ભગવાનના આશીર્વાદ અને વડીલોની શુભેચ્છાઓ સાથે',
    enLine: 'With the blessings of the Almighty and our elders',
  },

  // The two sets of parents, mother first, as written on the card
  brideParents: { en: 'Mrs. Dimpalben & Kishorbhai Koyani', gu: 'શ્રીમતી ડિમ્પલબેન તથા કિશોરભાઈ કોયાણી' },
  groomParents: { en: 'Mrs. Naynaben & Manojbhai Jarsaniya', gu: 'શ્રીમતી નયનાબેન તથા મનોજભાઈ જારસાણીયા' },
  hosts: { en: 'Koyani Family & Jarsaniya Family', gu: 'કોયાણી પરિવાર તથા જારસાણીયા પરિવાર' },

  // One entry per day; every event is shown with its time. Delete an event to drop it.
  days: [
    {
      date: '2027-01-31',
      title: { en: 'Engagement', gu: 'સગાઈ' },
      sky: 'dusk',
      events: [
        { time: '18:00', en: 'Engagement Ceremony', gu: 'સગાઈ વિધિ' },
        { time: '19:00', en: 'Dinner', gu: 'રાત્રિભોજન' },
      ],
    },
    {
      date: '2027-02-01',
      title: { en: 'Pre-Wedding Functions', gu: 'લગ્ન પૂર્વેના પ્રસંગો' },
      events: [
        { time: '07:00', en: 'Mandap Ceremony', gu: 'મંડપ વિધિ', sky: 'dawn' },
        { time: '11:00', en: 'Mamera Ceremony', gu: 'મામેરું', sky: 'noon' },
        { time: '12:00', en: 'Lunch', gu: 'બપોરનું ભોજન', sky: 'noon' },
        { time: '15:00', en: 'Haldi Ceremony', gu: 'હલ્દી વિધિ', sky: 'golden' },
        { time: '18:00', en: 'Sangeet Ceremony', gu: 'સંગીત સંધ્યા', sky: 'dusk' },
        { time: '19:00', en: 'Dinner', gu: 'રાત્રિભોજન', sky: 'night' },
      ],
    },
    {
      date: '2027-02-02',
      title: { en: 'Wedding', gu: 'લગ્ન' },
      sky: 'noon',
      events: [
        { time: '12:00', en: 'Wedding Ceremony', gu: 'લગ્ન વિધિ' },
        { time: '12:00', en: 'Lunch', gu: 'બપોરનું ભોજન' },
      ],
    },
  ],

  // Same venue for every function. The name comes from the Google Maps link below.
  venue: {
    name: 'Jagani Patel Samaj',
    en: 'Same venue for all functions',
    gu: 'બધા પ્રસંગો એક જ સ્થળે',
    mapUrl: 'https://maps.app.goo.gl/uUMVcsu22qLZTh8n6',
  },

  rsvp: { phone: '9724367532', countryCode: '91' },
  utcOffset: '+05:30', // India; used by the countdown

  closing: {
    en: 'We look forward to celebrating with you',
    gu: 'આપની ઉપસ્થિતિ અમારા માટે આશીર્વાદ સમાન છે',
  },

  music: {
    src: 'assets/audio/wedding-loop.mp3', // original loop (scripts/invitation-music.py); swap in your own file here
    volume: 0.6,
  },
}

/* ---------------------------------------------------------------- helpers */
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS_GU = ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટેમ્બર', 'ઑક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર']
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const WEEKDAYS_GU = ['રવિવાર', 'સોમવાર', 'મંગળવાર', 'બુધવાર', 'ગુરુવાર', 'શુક્રવાર', 'શનિવાર']
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const rand = (a, b) => a + Math.random() * (b - a)

// Calendar dates are read as UTC parts, so no local timezone can shift them
function parseDay(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

function clockLabel(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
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
  const days = d.days.map((day) => {
    const dt = parseDay(day.date)
    return {
      ...day,
      dt,
      dayNumber: dt.getUTCDate(),
      dayLabel: String(dt.getUTCDate()).padStart(2, '0'),
      ord: ordinal(dt.getUTCDate()),
      year: dt.getUTCFullYear(),
      monthName: MONTHS[dt.getUTCMonth()],
      monthGu: MONTHS_GU[dt.getUTCMonth()],
      weekday: WEEKDAYS[dt.getUTCDay()],
      weekdayGu: WEEKDAYS_GU[dt.getUTCDay()],
      long: `${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`,
      events: day.events.map((e) => ({ ...e, label: clockLabel(e.time) })),
    }
  })
  const first = days[0]
  const last = days[days.length - 1]
  const digits = String(d.rsvp.phone).replace(/\D/g, '')
  const cc = String(d.rsvp.countryCode || '').replace(/\D/g, '')
  return {
    ...d,
    days,
    first,
    last,
    year: first.year,
    // the countdown runs to the first function
    target: Date.parse(`${first.date}T${first.events[0].time}:00${d.utcOffset}`),
    phoneShown: digits.length === 10 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits,
    telHref: `tel:+${cc}${digits}`,
    waHref: `https://wa.me/${cc}${digits}?text=${encodeURIComponent(`Namaste! RSVP for ${d.bride.name} & ${d.groom.name}'s wedding: `)}`,
  }
}

function countdownParts(target, now = Date.now()) {
  const ms = Math.max(0, target - now)
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor(ms / 3600000) % 24,
    minutes: Math.floor(ms / 60000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  }
}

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
function ganeshaSvg(cls = 'ganesha') {
  return `<svg class="${cls}" viewBox="0 0 100 110" aria-hidden="true">${GANESHA_PATHS.map((d) => `<path pathLength="1" d="${d}"/>`).join('')}</svg>`
}
