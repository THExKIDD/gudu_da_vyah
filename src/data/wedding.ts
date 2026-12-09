export interface WeddingEvent {
  id: 'shagun' | 'haldi' | 'sangeet' | 'wedding';
  title: string;
  subtitle: string;
  date: string;
  timeOfDay: string;
  time: string;
  venueName: string;
  venueAddress: string;
  mapUrl: string;
  dressCode: string;
  dressSwatches: string[];
  description: string;
  theme: {
    bgFrom: string;
    bgTo: string;
    accent: string;
    border: string;
    badgeBg: string;
  };
}

export interface RoyalFrameSlot {
  id: string;
  title: string;
  caption: string;
  placeholderNote: string;
  imageUrl?: string;
}

export const WEDDING_DATA = {
  hashtag: '#GuduDaVyah',
  shloka: {
    text: 'ੴ ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ',
    translation: 'With the Divine Blessings of the Almighty',
  },
  couple: {
    brideFirstName: 'Palak',
    groomFirstName: 'Karan',
    brideParents: {
      father: 'Shri Vipan Arora',
      mother: 'Smt. Kiran Bala',
    },
    groomParents: {
      father: '[Groom’s Father Name]',
      mother: '[Groom’s Mother Name]',
    },
  },
  mainDate: {
    display: '23 January 2027',
    shortDisplay: '23 · 01 · 2027',
    isoTarget: '2027-01-23T11:00:00+05:30',
  },
  intro: {
    prompt: 'Tap to Open the Royal Invitation',
    subPrompt: 'Best experienced with sound',
  },
  hero: {
    invitationLine: 'Together with their families',
    blessingLine:
      'Request the honour of your gracious presence & blessings on the auspicious occasion of the wedding celebrations of',
  },
  story: {
    heading: 'Two Hearts, One Sacred Journey',
    note: 'With joy in our hearts and warmth in our souls, our families come together to celebrate love, laughter, and a lifetime of togetherness.',
  },
  scratchVenue: {
    heading: 'The Grand Celebration Venue',
    subHeading: 'Scratch the golden seal below to unveil where the festivities await',
    scratchLabel: 'Scratch to Reveal',
    venueName: '[Wedding Venue Name Placeholder]',
    venueAddress: '[Full Venue Address, City, PIN Placeholder]',
    mapUrl: 'https://maps.google.com/?q=India',
    mapButtonLabel: 'Open in Google Maps',
  },
  events: [
    {
      id: 'shagun',
      title: 'Shagun',
      subtitle: 'Auspicious Beginnings & Blessings',
      date: 'Thursday, 21 January 2027',
      timeOfDay: 'Daytime Ceremony',
      time: '[Time Placeholder — e.g. 11:00 AM Onwards]',
      venueName: '[Shagun Venue Name Placeholder]',
      venueAddress: '[Shagun Venue Address Placeholder]',
      mapUrl: 'https://maps.google.com/?q=India',
      dressCode: 'Traditional Festive — Crimson, Maroon & Gold',
      dressSwatches: ['#5C0A1E', '#C9A24B', '#FBF5E6'],
      description:
        'An intimate afternoon of sacred rituals, blessings, and warm family welcomes as the wedding festivities commence.',
      theme: {
        bgFrom: '#4A0717',
        bgTo: '#29030C',
        accent: '#E8CF8F',
        border: 'rgba(201, 162, 75, 0.45)',
        badgeBg: 'rgba(201, 162, 75, 0.14)',
      },
    },
    {
      id: 'haldi',
      title: 'Haldi',
      subtitle: 'Turmeric, Sunshine & Joy',
      date: 'Friday, 22 January 2027',
      timeOfDay: 'Morning / Day',
      time: '[Time Placeholder — e.g. 11:00 AM Onwards]',
      venueName: '[Haldi Venue Name Placeholder]',
      venueAddress: '[Haldi Venue Address Placeholder]',
      mapUrl: 'https://maps.google.com/?q=India',
      dressCode: 'Shades of Marigold, Mustard, Yellow & Ivory',
      dressSwatches: ['#E6A817', '#F7C948', '#FBF5E6'],
      description:
        'A vibrant, sunlit morning filled with turmeric blessings, marigold showers, folk songs, and joyful laughter.',
      theme: {
        bgFrom: '#4F3706',
        bgTo: '#2C1D03',
        accent: '#F7D26A',
        border: 'rgba(247, 210, 106, 0.45)',
        badgeBg: 'rgba(247, 210, 106, 0.15)',
      },
    },
    {
      id: 'sangeet',
      title: 'Sangeet',
      subtitle: 'Music, Dance & Starry Revelry',
      date: 'Friday, 22 January 2027',
      timeOfDay: 'Evening / Night',
      time: '[Time Placeholder — e.g. 7:30 PM Onwards]',
      venueName: '[Sangeet Venue Name Placeholder]',
      venueAddress: '[Sangeet Venue Address Placeholder]',
      mapUrl: 'https://maps.google.com/?q=India',
      dressCode: 'Glamorous Jewel Tones, Emerald, Midnight & Shimmer',
      dressSwatches: ['#0F4C3A', '#14284B', '#C9A24B'],
      description:
        'An unforgettable evening of dazzling performances, dhol beats, and dancing under the stars.',
      theme: {
        bgFrom: '#10243E',
        bgTo: '#0A1324',
        accent: '#E8CF8F',
        border: 'rgba(201, 162, 75, 0.45)',
        badgeBg: 'rgba(201, 162, 75, 0.15)',
      },
    },
    {
      id: 'wedding',
      title: 'The Wedding',
      subtitle: 'Sacred Vows & Eternal Union',
      date: 'Saturday, 23 January 2027',
      timeOfDay: 'Grand Ceremony',
      time: '[Time Placeholder — Baraat & Muhurat]',
      venueName: '[Wedding Venue Name Placeholder]',
      venueAddress: '[Wedding Venue Address Placeholder]',
      mapUrl: 'https://maps.google.com/?q=India',
      dressCode: 'Royal Ethnic — Ivory, Pastel Rose, Gold & Maroon',
      dressSwatches: ['#FBF5E6', '#C9A24B', '#5C0A1E'],
      description:
        'With the blessings of elders and loved ones, Palak & Karan unite in sacred matrimony.',
      theme: {
        bgFrom: '#5C0A1E',
        bgTo: '#30040F',
        accent: '#F3DF9E',
        border: 'rgba(232, 207, 143, 0.55)',
        badgeBg: 'rgba(232, 207, 143, 0.16)',
      },
    },
  ] as WeddingEvent[],
  royalFrames: [
    {
      id: 'frame-1',
      title: 'The Bride & Groom',
      caption: 'Palak & Karan',
      placeholderNote: 'Royal Caricature Portrait — Coming Soon',
    },
    {
      id: 'frame-2',
      title: 'Sangeet & Celebrations',
      caption: 'Dancing into Forever',
      placeholderNote: 'Caricature Illustration — Coming Soon',
    },
    {
      id: 'frame-3',
      title: 'The Sacred Vows',
      caption: '23 · 01 · 2027',
      placeholderNote: 'Wedding Portrait — Coming Soon',
    },
  ] as RoyalFrameSlot[],
  audio: {
    label: 'Wedding Shehnai',
    // Free / Wikimedia Commons / Royalty-free classical Shehnai or synthesized fallback
    // We also include a gentle Web Audio API classical raag synthesizer fallback if external MP3 is offline
    src: '/audio/shehnai.mp3',
  },
  footer: {
    closingShloka: 'ੴ ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ • Forever Blessed Together',
    thankYou: 'We cannot wait to celebrate this joyous milestone with you.',
    signOff: 'With Love, The Arora & Jaggi Families',
  },
};
