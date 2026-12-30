// 28 and 29 Magh 2083 in the Nepali calendar.
const WEDDING_AT = '2027-02-11T11:00:00+05:45'

// The only place to edit names, dates, venues and contacts.
// Every date string, countdown and map link is derived from here.
export const wedding = {
  // Full address once hosted, e.g. "https://example.com". Needed for the link preview image.
  siteUrl: 'https://angila-weds-shankar.vercel.app',

  bride: {
    firstName: 'Angila',
    fullName: 'Angila Kapri',
    family: 'Kapri',
    phone: '+977 986-1194949',
  },
  groom: {
    firstName: 'Shankar',
    fullName: 'Shankar Neupane',
    family: 'Neupane',
    phone: '+977 986-5431472',
  },

  timeZone: 'Asia/Kathmandu',
  city: 'Dhading',
  ceremonyAt: WEDDING_AT,

  // Shown on the invitation when the link carries no guest name.
  defaultGuest: 'Family & Friends',

  events: [
    {
      id: 'wedding',
      title: 'The Wedding',
      nepaliTitle: 'विवाह',
      startsAt: WEDDING_AT,
      venueLabel: 'Venue',
      venue: 'Creek Resort, Dhading',
    },
    {
      id: 'reception',
      title: 'The Reception',
      nepaliTitle: 'स्वागत समारोह',
      startsAt: '2027-02-12T11:00:00+05:45',
      venueLabel: 'At the groom’s home',
      venue: 'Madhyabindu-6, Baruwa, Nawalparasi',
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
}
