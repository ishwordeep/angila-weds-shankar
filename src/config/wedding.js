// Guests only see the Nepali date. The clock time beside it drives the countdown, the hour and the weekday,
// because browsers cannot convert to the Nepali calendar. Change both together.
const WEDDING_AT = '2027-02-11T11:00:00+05:45'
const WEDDING_DATE = { day: 28, month: 'Magh', year: 2083 }

// The only place to edit names, dates, venues and contacts.
// Every countdown and map link is derived from here.
export const wedding = {
  // Full address once hosted, e.g. "https://example.com". Needed for the link preview image.
  siteUrl: 'https://angila-weds-shankar.vercel.app',

  bride: {
    firstName: 'Angila',
    fullName: 'Dr. Angila Kapri',
    family: 'Kapri',
    phone: '+977 986-1194949',
  },
  groom: {
    firstName: 'Shankar',
    fullName: 'Er. Shankar Neupane',
    family: 'Neupane',
    phone: '+977 986-5431472',
  },

  timeZone: 'Asia/Kathmandu',
  city: 'Dhading',
  ceremonyAt: WEDDING_AT,
  ceremonyDate: WEDDING_DATE,

  // Shown on the invitation when the link carries no guest name.
  defaultGuest: 'Family & Friends',

  events: [
    {
      id: 'wedding',
      title: 'The Wedding',
      nepaliTitle: 'विवाह',
      startsAt: WEDDING_AT,
      date: WEDDING_DATE,
      venueLabel: 'Venue',
      venue: 'Creek Resort, Dhading',
    },
    {
      id: 'reception',
      title: 'The Reception',
      nepaliTitle: 'स्वागत समारोह',
      startsAt: '2027-02-12T11:00:00+05:45',
      date: { day: 29, month: 'Magh', year: 2083 },
      venueLabel: 'At the groom’s home',
      venue: 'Madhyabindu-6, Baruwa, Nawalpur',
      // The house has no listing on Google Maps, so the address alone cannot find it.
      coordinates: '27.579153,84.019750',
    },
  ],

  story: [
    {
      photo: {
        src: 'img/story-met.webp',
        alt: 'Shankar and Angila years ago, standing side by side and smiling, in watercolour',
      },
      caption: 'a secret, shared',
      nepaliTitle: 'पहिलो भेट',
      title: 'We met',
      text: 'It looked like any other day, and it was the last ordinary one.',
    },
    {
      photo: {
        src: 'img/story-fell.webp',
        alt: 'Angila and Shankar on a mountain top with their arms wide open, in watercolour',
      },
      caption: 'nowhere else to be',
      nepaliTitle: 'माया',
      title: 'We fell',
      text: 'Slowly, then every day.',
    },
    {
      photo: {
        src: 'img/story-promise.webp',
        alt: 'Shankar carrying Angila on his back, both laughing, in watercolour',
      },
      caption: 'already a yes',
      nepaliTitle: 'वचन',
      title: 'We promised',
      text: 'Forever sounded too far away. So we promised tomorrow, and every tomorrow after it.',
    },
  ],
}
