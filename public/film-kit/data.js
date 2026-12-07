/* =============================================================================
   The wedding details every film invitation (invitation20 - invitation23) shows.
   Edit this one file and all four pages change. Leave an optional block out (or
   make it empty) and its section is dropped. Every `photo` field is optional: with no photo a
   drawn picture (scenes.js) is shown in its place.
   ========================================================================== */

'use strict'

const invitationData = {
  bride: { name: 'Kirti', surname: 'Koyani' },
  groom: { name: 'Dharmil', surname: 'Jarsaniya' },

  // The two sets of parents, mother first, as written on the wedding card
  brideParents: 'Mrs. Dimpalben & Kishorbhai Koyani',
  groomParents: 'Mrs. Naynaben & Manojbhai Jarsaniya',
  families: 'Koyani & Jarsaniya families',

  blessing: { script: 'શ્રી ગણેશાય નમઃ', en: 'Shree Ganeshaya Namah' },
  message:
    'You and your family are warmly invited to this joyous occasion in our family. Your presence and blessings will make the day even more special.',
  note: 'We can’t wait to celebrate with you. Your presence will make Kirti & Dharmil’s wedding complete.',

  // The big day: shown on the scratch card and counted down to (India time)
  wedding: { date: '2027-02-02', time: '12:00' },
  utcOffset: '+05:30',

  // One venue for every function (the name was read from the Google Maps link)
  venue: {
    name: 'Jagani Patel Samaj',
    line: 'Same venue for all functions',
    mapUrl: 'https://maps.app.goo.gl/uUMVcsu22qLZTh8n6',
    photo: '',
  },

  // Every function, in order. `times` lists what happens and when (24-hour clock).
  // `key` picks the drawn picture (engagement, mandap, haldi, sangeet, wedding); `photo` replaces it;
  // `dress` (optional) shows as "Dress code: …" on the function.
  celebrations: [
    {
      key: 'engagement',
      name: 'Engagement',
      date: '2027-01-31',
      times: [
        { time: '18:00', label: 'Engagement Ceremony' },
        { time: '19:00', label: 'Dinner' },
      ],
    },
    {
      key: 'mandap',
      name: 'Mandap & Mamera',
      date: '2027-02-01',
      times: [
        { time: '07:00', label: 'Mandap Ceremony' },
        { time: '11:00', label: 'Mamera Ceremony' },
        { time: '12:00', label: 'Lunch' },
      ],
    },
    { key: 'haldi', name: 'Haldi', date: '2027-02-01', times: [{ time: '15:00', label: 'Haldi Ceremony' }] },
    {
      key: 'sangeet',
      name: 'Sangeet',
      date: '2027-02-01',
      times: [
        { time: '18:00', label: 'Sangeet Ceremony' },
        { time: '19:00', label: 'Dinner' },
      ],
    },
    {
      key: 'wedding',
      name: 'Wedding',
      date: '2027-02-02',
      times: [
        { time: '12:00', label: 'Wedding Ceremony' },
        { time: '12:00', label: 'Lunch' },
      ],
    },
  ],

  // `replyBy` (optional) adds "Kindly reply by …" above the form, for example 'Monday, 25 January 2027'.
  rsvp: { phone: '9724367532', countryCode: '91', label: 'RSVP and enquiries', replyBy: '' },
  // Optional name shown under "For any information", for example 'Kishorbhai Koyani'.
  contactName: '',

  // Optional "Order of the day" for one day, for example { time: '18:30', label: 'Baraat arrives', note: 'With dhol' }.
  // Empty = the page lists every function's times, day by day, from `celebrations`.
  orderOfDay: [],
  // Optional "Good to know" cards, for example { icon: '🎁', title: 'Gifts', text: '…' }. Empty = no section.
  goodToKnow: [],
  // Optional dress code: { text: 'Come in traditional attire…', palette: [{ color: '#5c1424', name: 'Maroon' }], avoid: 'Please avoid all red.' }
  // (a plain string also works and is shown as the text). Empty = no section.
  dressCode: '',

  music: { src: '../film-kit/audio/wedding-loop.mp3', volume: 0.6 },
}
