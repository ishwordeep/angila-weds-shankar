// 28 and 29 Magh 2083 in the Nepali calendar.
const BARAAT_AT = '2027-02-11T17:30:00+05:45'
const CEREMONY_AT = '2027-02-11T19:41:00+05:45'
const RECEPTION_AT = '2027-02-12T19:30:00+05:45'
const CEREMONY_CITY = 'Dhading'

// The only place to edit names, dates, venues and contacts.
// Every date string, countdown, calendar link and map link is derived from here.
export const wedding = {
  // While true, phone numbers are shown but not callable, so nobody rings a placeholder number.
  isDraft: true,

  // Full address once hosted, e.g. "https://example.com". Needed for the link preview image.
  siteUrl: 'https://angila-weds-shankar.vercel.app',

  bride: { firstName: 'Angila', fullName: 'Angila Kapri', family: 'Kapri', phone: '+977 980-1000000' },
  groom: { firstName: 'Shankar', fullName: 'Shankar Neupane', family: 'Neupane', phone: '+977 980-2000000' },

  timeZone: 'Asia/Kathmandu',
  city: CEREMONY_CITY,
  ceremonyAt: CEREMONY_AT,

  // Shown on the invitation when the link carries no guest name.
  defaultGuest: 'Family & Friends',

  events: [
    {
      id: 'wedding',
      title: 'The Wedding',
      nepaliTitle: 'विवाह',
      startsAt: BARAAT_AT,
      endsAt: '2027-02-11T23:59:00+05:45',
      invitationTime: { label: 'Pheras at', at: CEREMONY_AT },
      schedule: [
        { label: 'Baraat', at: BARAAT_AT },
        { label: 'Pheras, the auspicious hour', at: CEREMONY_AT },
        { label: 'Dinner and blessings', at: '2027-02-11T21:00:00+05:45' },
      ],
      venue: 'Creek Resort',
      city: CEREMONY_CITY,
      attire: 'Traditional',
    },
    {
      id: 'reception',
      title: 'The Reception',
      nepaliTitle: 'स्वागत समारोह',
      startsAt: RECEPTION_AT,
      endsAt: '2027-02-12T23:30:00+05:45',
      invitationTime: { label: 'From', at: RECEPTION_AT },
      schedule: [
        { label: 'An evening of lights', at: RECEPTION_AT },
        { label: 'Dinner and dancing', at: '2027-02-12T20:30:00+05:45' },
      ],
      venue: 'The Mirror Pavilion',
      city: 'Kathmandu',
      attire: 'Festive formal',
    },
  ],

  story: [
    {
      photo: { src: 'img/couple-close.jpg', alt: 'The couple, forehead to forehead' },
      caption: 'a secret, shared',
      nepaliTitle: 'पहिलो भेट',
      title: 'We met',
      text: 'Nobody rang a bell. It looked like any other day, and it was the last ordinary one.',
    },
    {
      photo: { src: 'img/couple-paint.jpg', alt: 'The couple in wedding dress, painted in warm colours' },
      caption: 'nowhere else to be',
      nepaliTitle: 'माया',
      title: 'We fell',
      text: 'The way evening enters a house: no one sees it happen, and then every lamp is lit.',
    },
    {
      photo: { src: 'img/bride.jpg', alt: 'The bride smiling in profile' },
      caption: 'already a yes',
      nepaliTitle: 'वचन',
      title: 'We promised',
      text: 'Forever sounded too far away. So we promised tomorrow, and every tomorrow after it.',
    },
  ],

  gallery: [
    { src: 'img/bride-close.jpg', alt: 'The bride in profile', caption: 'the reason he looks up' },
    { src: 'img/couple-paint.jpg', alt: 'The couple, painted', caption: 'the world can wait' },
    { src: 'img/groom.jpg', alt: 'The groom, arms folded', caption: 'the reason she laughs' },
  ],
}
