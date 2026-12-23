// Business facts — from PRD section 1 only. Anything in [brackets] is a placeholder to confirm with the owner.
export const PHONE_DISPLAY = '+91 88677 64826';
export const TEL = 'tel:+918867764826';
export const WA = 'https://wa.me/918867764826';
export const waLink = (text: string) => `${WA}?text=${encodeURIComponent(text)}`;
export const TRIAL_MSG = 'Hello Gravity Dance Academy! I would like to book a trial class.';

export const RATING = 4.9;
export const REVIEWS = 312;

export const ADDRESS =
  'Ground Floor, 2930, 15, 2nd Cross Rd, near Mahakavi Kuvempu Road, D-Block, 2nd Stage, Rajajinagar, Bengaluru, Karnataka 560010';
export const LANDMARK = 'Behind Mahakavi Kuvempu Road Metro Station';
const MAP_Q = 'Gravity Dance Academy, 2nd Cross Rd, D-Block, 2nd Stage, Rajajinagar, Bengaluru 560010';
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_Q)}&output=embed`;
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_Q)}`;

const img = (name: string) => ({
  src: `/images/gravity/${name}-1280.webp`,
  srcSet: `/images/gravity/${name}-640.webp 640w, /images/gravity/${name}-1280.webp 1280w`,
});
export const IMAGES = {
  studio: img('studio'),
  family: img('inauguration'),
  storefront: img('storefront'),
  shekar: img('shekar'),
  stageShow: img('stage-show'),
  kgf: img('kgf-stage'),
  kids: img('kids-class'),
  hebbal: img('hebbal-opening'),
  solo: img('dkd-solo'),
  classroom: img('studio-class'),
  logo: '/images/gravity/logo-320.webp',
};

export type Age = 'Kids' | 'Teens' | 'Adults';
const ALL: Age[] = ['Kids', 'Teens', 'Adults'];

// From the academy's Instagram bio + studio signboard.
export const STYLES: { name: string; line: string; who: Age[] }[] = [
  { name: 'Western dance', line: 'Hip-hop, freestyle and film-song routines.', who: ALL },
  { name: 'Bharatanatyam', line: 'Classical grace, rhythm and expression.', who: ALL },
  { name: 'Gymnastics', line: 'Flips, flexibility and strength.', who: ['Kids', 'Teens'] },
  { name: 'Zumba fitness', line: 'Dance workouts that feel like a party.', who: ['Adults'] },
  { name: 'Personal training', line: 'One-on-one coaching at your pace.', who: ALL },
  { name: 'TV show prep', line: 'Routines and coaching for TV dance shows.', who: ['Teens', 'Adults'] },
];

// To confirm with the owner: age ranges and exact times. Fill `ages` (e.g. '5 to 12') and `time`
// (e.g. '5:30 to 6:30 PM') and they appear on the page. While empty, the page points to WhatsApp instead.
export const BATCHES: Record<Age, { ages: string; rows: { day: string; time: string }[] }> = {
  Kids: { ages: '', rows: [{ day: 'Weekday evenings', time: '' }, { day: 'Saturday', time: '' }, { day: 'Sunday', time: '' }] },
  Teens: { ages: '', rows: [{ day: 'Weekday evenings', time: '' }, { day: 'Weekend', time: '' }] },
  Adults: { ages: '', rows: [{ day: 'Early morning', time: '' }, { day: 'Late evening', time: '' }, { day: 'Weekend', time: '' }] },
};

// To confirm with the owner: a bio for Shekar Master, and the other teachers. Add { name, role, img } and a row of portraits appears.
export const SHEKAR_BIO = '';
export const TEAM: { name: string; role: string; img: string }[] = [];

// Performance videos: put compressed .mp4 files in public/videos and add { src, poster, caption }. They show above the photos.
export const VIDEOS: { src: string; poster: string; caption: string }[] = [];

export const PHOTOS = [
  { img: IMAGES.kgf, pos: '50% 50%', alt: 'Gravity dancers in the KGF stage act with red lights and smoke', caption: 'KGF stage act, choreographed by Shekar Master' },
  { img: IMAGES.solo, pos: '50% 48%', alt: 'A Gravity dancer holding a graceful low pose in the studio', caption: 'Dance Karnataka Dance, Round 2' },
  { img: IMAGES.kids, pos: '40% 50%', alt: 'Kids in yellow T-shirts dancing together in the studio', caption: 'Kids batch in full swing' },
  { img: IMAGES.hebbal, pos: '55% 50%', alt: 'Students cheering with Shekar Master at the Hebbal branch opening', caption: 'Opening day at our Hebbal branch' },
  { img: IMAGES.family, pos: '50% 60%', alt: 'Gravity students, families and teachers together at the studio opening pooja, with gold and black balloons', caption: 'The Gravity family at our studio opening' },
  { img: IMAGES.classroom, pos: '45% 50%', alt: 'A Gravity class rehearsing a routine in the studio', caption: 'Every routine starts in class' },
];

// Themes from the Google reviews, in our own words (not quotes).
export const THEMES = [
  { title: 'Stage confidence', text: 'Parents say their children now perform on any stage without fear.' },
  { title: 'Choreography they love', text: 'Shekar Master and his team are named again and again for their teaching and routines.' },
  { title: 'Real chances to perform', text: 'Students get to perform at functions and shows, a real platform to show their talent.' },
];
