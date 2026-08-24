import type { WeddingExperience } from '../types/wedding';

// These demo photographs remain only so the sample renders beautifully out of
// the box. Replace every import in this asset block when preparing a real wedding.
import hero from '../assets/sample-wedding/m2.webp';
import hero2 from '../assets/sample-wedding/a9.webp';
import storyPortrait from '../assets/sample-wedding/a7.webp';
import storyDetail from '../assets/sample-wedding/a9.webp';
import promisePortrait from '../assets/sample-wedding/a11.webp';
import photo01 from '../assets/sample-wedding/a1.webp';
import photo02 from '../assets/sample-wedding/a2.webp';
import photo03 from '../assets/sample-wedding/a3.webp';
import photo04 from '../assets/sample-wedding/a4.webp';
import photo05 from '../assets/sample-wedding/a5.webp';
import photo06 from '../assets/sample-wedding/a6.webp';
import photo07 from '../assets/sample-wedding/a7.webp';
import photo08 from '../assets/sample-wedding/a8.webp';
import photo09 from '../assets/sample-wedding/a9.webp';
import photo10 from '../assets/sample-wedding/a10.webp';
import photo11 from '../assets/sample-wedding/a11.webp';
import floralCorner from '../assets/sample-wedding/florals/s7.webp';
import floralCenter from '../assets/sample-wedding/florals/s2.webp';
import floralWedding from '../assets/sample-wedding/florals/s5.webp';
import floralCardBottom from '../assets/sample-wedding/florals/s9.webp';
import ceremonyVenue from '../assets/church-venue.webp';
import receptionVenue from '../assets/reception-venue.webp';
import attireBackground from '../assets/attire-bg.webp';
import page1leave from '../assets/sample-wedding/leaves/leave1.png';
import page1underline from '../assets/sample-wedding/underline/underline1.png';
import page1and from '../assets/sample-wedding/extras/and.png';
import heroNoBorder from '../assets/sample-wedding/bordered.png';

const galleryPhoto = (id: string, src: string, caption: string, alt: string) => ({ id, src, caption, alt });

export const sampleWedding: WeddingExperience = {
  // ============================================================
  // COUPLE IDENTITY
  // Names, initials, accessible monogram text, and the backend slug.
  // Keep the slug aligned with VITE_WEDDING_SLUG and Supabase.
  // ============================================================
  identity: {
    slug: 'eve-and-ray',
    coupleNames: 'Eve & Ray',
    shortNames: 'E & R',
    monogramAlt: 'Eve and Ray wedding monogram',
    weddingDate: '2027-12-18T15:30:00+08:00',
  },

  // ============================================================
  // BRANDING
  // Studio credit shown at the end of the invitation.
  // ============================================================
  branding: {
    companyName: 'DreamZ',
    signature: 'Crafted with love by DreamZ, creating timeless digital wedding experiences.',
  },

  // ============================================================
  // OPENING EXPERIENCE
  // Verse, invitation wording, and optional background music.
  // ============================================================
  opening: {
    verse: 'I have found the one whom my soul loves.',
    citation: 'Song of Solomon 3:4',
    musicSrc: '/bg-music.mp3?v=20260815',
    familyLine: 'Together with their families',
    revealLine: 'December 18, 2027',
  },

  // ============================================================
  // TEMPLATE
  // Selects the layout family. Visual styling remains in styles.css.
  // ============================================================
  templateId: 'elegant-floral',

  // ============================================================
  // ASSETS
  // Replace these imports above for a real wedding. Decorative florals,
  // curtains, and the Bible image belong to this template and may remain.
  // ============================================================
  assets: {
    hero,
    hero2,
    heroNoBorder, // Main cover portrait.
    storyPortrait, // Main photograph in the Our Story section.
    storyDetail, // RSVP background photograph.
    promisePortrait, // Full-width promise/chapter photograph.
    ceremonyVenue, // Ceremony location photograph.
    receptionVenue, // Reception location photograph.
    attireBackground, // Background texture/photo for attire guidance.
    florals: { corner: floralCorner, center: floralCenter, wedding: floralWedding, cardBottom: floralCardBottom },
    leaves: { leaves1: page1leave },
    underline: { underline1: page1underline },
    page1and,
  },

  // ============================================================
  // EDITABLE INVITATION COPY
  // All narrative copy displayed by the template lives here.
  // Remove the optional story or promise object to hide that section safely.
  // ============================================================
  copy: {
    coverKicker: 'Together with their families',
    scrollCue: 'Begin our story',
    story: {
      eyebrow: 'Where it all began',
      title: 'Our Story',
      kicker: 'One rainy afternoon, one shared umbrella.',
      heading: 'A quiet hello became a lifetime of choosing each other.',
      text: 'Eve and Ray first met over coffee in Makati, where a quick introduction stretched into hours of conversation. Through Sunday drives, family dinners, and every ordinary day in between, they found a love that felt steady, joyful, and unmistakably like home.',
      photoCaption: 'The beginning of always',
      photoAlt: 'Eve and Ray together',
      quote: 'In you, I found both my greatest adventure and my safest place.',
    },
    promise: {
      eyebrow: 'The next chapter',
      title: 'The promise\nof forever.',
      text: 'With grateful hearts, we invite you to witness the day we begin our forever.',
      photoAlt: 'Eve and Ray embracing',
    },
    gallery: {
      eyebrow: 'Captured in between',
      title: 'The Gallery',
      intro: 'The laughter, the quiet glances, and the little moments that led us here.',
      instructions: 'Use the arrows or swipe through the photographs.',
      filmLabel: 'Watch our prenup film',
      filmUrl: undefined,
    },
    attireNote: 'Please avoid wearing white',
    guestGuide: {
      eyebrow: 'Guest guide',
      title: 'A few thoughtful notes',
      intro: 'Helpful information for the wedding day.',
    },
    closingLine: 'And so our forever begins.',
  },

  // ============================================================
  // CEREMONY, RECEPTION, AND ATTIRE
  // Date, time, venue, address, map action, and dress guidance.
  // Leave mapUrl blank until a verified location link is available.
  // ============================================================
  schedule: {
    ceremony: {
      title: 'Ceremony',
      dateTime: '2027-12-18T15:30:00+08:00',
      timeLabel: '3:30 PM',
      venue: 'Chapel on the Hill',
      address: 'Don Bosco Batulao, Batulao Road, Nasugbu, Batangas',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chapel+on+the+Hill+Don+Bosco+Batulao',
    },
    reception: {
      title: 'Reception',
      dateTime: '2027-12-18T17:30:00+08:00',
      timeLabel: '5:30 PM',
      venue: 'Splendido Taal Country Club',
      address: 'Tagaytay–Nasugbu Highway, Laurel, Batangas',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Splendido+Taal+Country+Club',
    },
    dressCode: {
      name: 'Black Tie Optional',
      description: 'We invite you to dress in timeless evening elegance.',
      colors: ['#A8AD99', '#B5A58E', '#C6B48D', '#4B463D'],
    },
  },

  // ============================================================
  // LOVE STORY TIMELINE
  // Optional structured story data for templates that display a timeline.
  // ============================================================
  chapters: [{
    id: 'our-story',
    order: 1,
    eyebrow: 'Chapter I',
    title: 'Our Story',
    blocks: [{ type: 'paragraph', text: 'A chance meeting over coffee became a love grounded in friendship, faith, and family.' }],
  }],

  // ============================================================
  // GALLERY
  // Replace the imported photos above. Captions are optional and may be removed.
  // ============================================================
  gallery: [
    galleryPhoto('our-story', photo01, 'Where We Began', 'Eve and Ray portrait'),
    galleryPhoto('together', photo02, 'Our Kind of Quiet', 'Eve and Ray together'),
    galleryPhoto('favorite-moment', photo03, 'A Favorite Afternoon', 'Eve and Ray sharing a favorite moment'),
    galleryPhoto('hand-in-hand', photo04, 'Side by Side', 'Eve and Ray walking together'),
    galleryPhoto('every-season', photo05, 'Through Every Season', 'Eve and Ray beside the water'),
    galleryPhoto('close-together', photo06, 'Home Is You', 'Eve and Ray beneath the trees'),
    galleryPhoto('joy', photo07, 'The Easiest Yes', 'Eve and Ray laughing together'),
    galleryPhoto('looking-ahead', photo08, 'Looking to Forever', 'Eve and Ray looking toward the horizon'),
    galleryPhoto('laughter', photo09, 'Always More Laughter', 'Eve and Ray sharing a light moment'),
    galleryPhoto('bright-days', photo10, 'Golden Days', 'Eve and Ray smiling together'),
    galleryPhoto('almost-forever', photo11, 'Almost Forever', 'Eve and Ray embracing'),
  ],

  // ============================================================
  // ENTOURAGE
  // Optional wedding-party data. Remove the array or leave it empty when unused.
  // ============================================================
  entourage: [
    { id: 'bride-father', name: 'Eduardo M. Santos', role: 'Parents of the Bride' },
    { id: 'bride-mother', name: 'Lorna P. Santos', role: 'Parents of the Bride' },
    { id: 'groom-father', name: 'Ricardo D. Reyes', role: 'Parents of the Groom' },
    { id: 'groom-mother', name: 'Marianne S. Reyes', role: 'Parents of the Groom' },
    { id: 'principal-01a', name: 'Antonio B. Dela Cruz', role: 'Principal Sponsors' },
    { id: 'principal-01b', name: 'Victoria B. Dela Cruz', role: 'Principal Sponsors' },
    { id: 'principal-02a', name: 'Benjamin C. Valdez', role: 'Principal Sponsors' },
    { id: 'principal-02b', name: 'Catherine C. Valdez', role: 'Principal Sponsors' },
    { id: 'principal-03a', name: 'Daniel R. Mercado', role: 'Principal Sponsors' },
    { id: 'principal-03b', name: 'Josephine R. Mercado', role: 'Principal Sponsors' },
    { id: 'principal-04a', name: 'Francis L. Aquino', role: 'Principal Sponsors' },
    { id: 'principal-04b', name: 'Melissa L. Aquino', role: 'Principal Sponsors' },
    { id: 'principal-05a', name: 'Raymond P. Garcia', role: 'Principal Sponsors' },
    { id: 'principal-05b', name: 'Andrea P. Garcia', role: 'Principal Sponsors' },
    { id: 'principal-06a', name: 'Christopher T. Lim', role: 'Principal Sponsors' },
    { id: 'principal-06b', name: 'Joanna T. Lim', role: 'Principal Sponsors' },
    { id: 'secondary-01a', name: 'Paolo S. Bautista', role: 'Secondary Sponsors' },
    { id: 'secondary-01b', name: 'Trisha S. Bautista', role: 'Secondary Sponsors' },
    { id: 'secondary-02a', name: 'Julius M. Herrera', role: 'Secondary Sponsors' },
    { id: 'secondary-02b', name: 'Nicole M. Herrera', role: 'Secondary Sponsors' },
    { id: 'secondary-03a', name: 'Adrian P. Manalo', role: 'Secondary Sponsors' },
    { id: 'secondary-03b', name: 'Bernadette P. Manalo', role: 'Secondary Sponsors' },
    { id: 'secondary-04a', name: 'Eugene K. Tan', role: 'Secondary Sponsors' },
    { id: 'secondary-04b', name: 'Celina K. Tan', role: 'Secondary Sponsors' },
    { id: 'secondary-05a', name: 'Mark D. Villanueva', role: 'Secondary Sponsors' },
    { id: 'secondary-05b', name: 'Kayla D. Villanueva', role: 'Secondary Sponsors' },
    { id: 'secondary-06a', name: 'Carlo N. Ramos', role: 'Secondary Sponsors' },
    { id: 'secondary-06b', name: 'Bea N. Ramos', role: 'Secondary Sponsors' },
    { id: 'maid-of-honor', name: 'Sofia Reyes', role: 'Maid of Honor' },
    { id: 'best-man', name: 'Miguel Santos', role: 'Best Man' },
    { id: 'bridesmaid-01', name: 'Sophia Anne Dela Cruz', role: 'Bridesmaids' },
    { id: 'bridesmaid-02', name: 'Nicole Frances Valdez', role: 'Bridesmaids' },
    { id: 'bridesmaid-03', name: 'Hannah Louise Mercado', role: 'Bridesmaids' },
    { id: 'bridesmaid-04', name: 'Patricia Mae Aquino', role: 'Bridesmaids' },
    { id: 'bridesmaid-05', name: 'Chloe Isabel Lim', role: 'Bridesmaids' },
    { id: 'groomsman-01', name: 'Miguel Antonio Bautista', role: 'Groomsmen' },
    { id: 'groomsman-02', name: 'Justin Patrick Herrera', role: 'Groomsmen' },
    { id: 'groomsman-03', name: 'John Paul Manalo', role: 'Groomsmen' },
    { id: 'groomsman-04', name: 'Matthew Kyle Tan', role: 'Groomsmen' },
    { id: 'groomsman-05', name: 'Sean Nathan Ramos', role: 'Groomsmen' },
    { id: 'flower-girl', name: 'Amelia Rose Santos', role: 'Flower Girl' },
    { id: 'ring-bearer', name: 'Lucas Miguel Reyes', role: 'Ring Bearer' },
  ],

  // ============================================================
  // GIFTS
  // Optional gift guidance. Remove the array or leave it empty to hide the section.
  // ============================================================
  gifts: [{
    id: 'gift-note',
    title: 'With Love and Gratitude',
    description: 'Your presence and prayers are the greatest gifts we could receive.',
    details: 'Should you wish to honor us with a gift, your thoughtful gesture would be warmly appreciated. For those who prefer to give in another way, a monetary gift toward the life we are building together would be cherished with heartfelt gratitude.',
  }],

  // ============================================================
  // RSVP
  // Guest-facing wording, policy flags, form options, and confirmations.
  // Backend validation and seat permissions must still be enforced in Supabase.
  // ============================================================
  rsvp: {
    deadline: '2027-11-18T23:59:59+08:00',
    allowPlusOne: false,
    allowChildren: false,
    defaultReservedSeats: 1,
    allowGuestMessage: true,
    intro: 'Kindly respond on or before November 18, 2027. We would be honored to celebrate with you.',
    policyTitle: 'A note about your invitation',
    policyText: 'We have lovingly reserved one seat in your name. As much as we adore your little ones, our celebration will be an adults-only occasion.',
    nameLabel: 'Your full name',
    namePlaceholder: 'How should we welcome you?',
    attendanceLabel: 'Will you join us?',
    seatsLabel: 'Reserved seats',
    messageLabel: 'A message for Eve ♡ Ray',
    messagePlaceholder: 'Leave a note for the happy couple.',
    submitLabel: 'Send my response',
    questions: [
      { id: 'attendance', label: 'Attendance', type: 'select', required: true, options: [{ label: 'Joyfully accept', value: 'yes' }, { label: 'Regretfully decline', value: 'no' }] },
      { id: 'guest-count', label: 'Reserved seats', type: 'select', required: true, options: [{ label: 'One reserved seat', value: '1' }] },
      { id: 'message', label: 'Message', type: 'textarea' },
    ],
    confirmation: {
      accepted: 'Your response has been received. We cannot wait to celebrate with you in December.',
      declined: 'Thank you for letting us know. We will hold you close in our hearts on the wedding day.',
    },
  },

  // ============================================================
  // GUEST GUIDE / FAQ
  // Optional practical information. Remove the array or leave it empty when unused.
  // ============================================================
  faqs: [
    { id: 'arrival', question: 'When should I arrive?', answer: 'Please arrive by 3:00 PM so everyone is comfortably seated before the ceremony begins at 3:30 PM.' },
    { id: 'plus-one', question: 'May I bring a plus-one?', answer: 'Because our celebration is intimate, we can only accommodate the guest named on this invitation.' },
    { id: 'children', question: 'May we bring children?', answer: 'We love your little ones, but our ceremony and reception will be an adults-only celebration.' },
    { id: 'parking', question: 'Is parking available?', answer: 'Complimentary parking is available at both venues. Ushers will be ready to guide you when you arrive.' },
    { id: 'photos', question: 'May we take photos?', answer: 'We invite you to be fully present during our unplugged ceremony. At the reception, please take and share as many memories as you like.' },
  ],
};
