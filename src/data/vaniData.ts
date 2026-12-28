export interface HeroSlide {
  id: string;
  headline: string;
  subheadline: string;
  image: string;
  alt: string;
  videoSrc?: string;
}

export interface StatItem {
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProgramItem {
  number: string;
  gradeRange: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
}

export interface EventItem {
  day: string;
  month: string;
  year: string;
  title: string;
  category: string;
  venue: string;
  description: string;
}

export interface GalleryAwardItem {
  id: number;
  title: string;
  year: string;
  blurb: string;
  image: string;
  left: number;
  top: number;
  width: number;
  height: number;
  ornate?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  alt: string;
}

export interface FacilityItem {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

export interface TrusteeItem {
  name: string;
  credentials?: string;
  designation: string;
  quote: string;
  photo: string;
}

export interface SisterInstitution {
  name: string;
  shortCode: string;
  since: string;
  location: string;
  logo: string;
}

export interface TestimonialItem {
  name: string;
  designation: string;
  quote: string;
  photo: string;
}

export const schoolInfo = {
  name: 'Vani Vidyalaya',
  fullName: 'Vani Vidyalaya Senior Secondary & Junior College',
  groupName: 'Meenakshi Group of Institutions',
  affiliation: 'Affiliated to CBSE, New Delhi',
  affiliationNo: '1930186',
  schoolCode: '55133',
  established: 2002,
  tagline: 'Excellence Through Endeavour',
  logo: '/assets/logos/vani-new-logo.webp',
  mgiLogo: '/assets/logos/mgi-logo.webp',
  favicon: '/assets/logos/favicon.webp',
  addressLine1: 'No.12, Vembuliamman Koil St,',
  addressLine2: 'K.K Nagar West, Chennai-78.',
  fullAddress: 'No.12, Vembuliamman Koil St, K.K Nagar West, Chennai-78.',
  mapUrl: 'https://maps.app.goo.gl/hAb3buS75hwdaY4U8',
  marqueeText: 'Admissions open for 2027-2028.',
  phone: '+91 94455 04543',
  phoneHref: 'tel:+919445504543',
  landline: '044 2364 0445',
  landlineHref: 'tel:+914423640445',
  whatsapp: 'https://wa.me/919445504543?text=Hello%20Vani%20Vidyalaya',
  email: 'admin@vanividyalaya.edu.in',
  emailHref: 'mailto:admin@vanividyalaya.edu.in',
  hours: 'Mon – Sat · 9:00 AM – 4:00 PM',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Vani+Vidyalaya+Senior+Secondary+Junior+College+KK+Nagar+West+Chennai&t=&z=16&ie=UTF8&iwloc=&output=embed',
  socials: {
    facebook: 'https://www.facebook.com/vanividyalayaseniorsecondaryjuniorcollege/',
    instagram: 'https://www.instagram.com/vanividyalaya_kknagar/',
    whatsapp: 'https://wa.me/919445504543?text=Hello%20Vani%20Vidyalaya',
    youtube: 'https://www.youtube.com/@VaniVidyalayakknagar',
  },
};

export const heroSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    headline: 'Where Heritage Meets Excellence.',
    subheadline:
      'Admissions Open for 2027–28 • CBSE Senior Secondary & Junior College, K.K. Nagar West, Chennai.',
    image: '/assets/campus/hero-campus.webp',
    alt: 'Vani Vidyalaya Senior Secondary & Junior College campus in Chennai',
  },
  {
    id: 'slide-2',
    headline: 'Learning Today, Leading Tomorrow.',
    subheadline:
      'Meenakshi Group of Institutions • CBSE Affiliation No. 1930186 • Shaping confident scholars since 2002.',
    image: '/assets/campus/students-group.webp',
    alt: 'Vani Vidyalaya students gathered outside the school campus',
  },
  {
    id: 'slide-3',
    headline: 'Rooted in Values, Ready for Tomorrow.',
    subheadline:
      'Holistic education combining smart classrooms, NCC discipline, heritage arts, and modern STEM labs.',
    image: '/assets/campus/flag-hoisting.webp',
    alt: 'Flag hoisting ceremony on the Vani Vidyalaya campus grounds',
  },
  {
    id: 'slide-4',
    headline: 'Celebrating Academic Excellence.',
    subheadline:
      '100% CBSE board pass record with 491/500 Class X highest score and national co-curricular honours.',
    image: '/assets/campus/achievers.webp',
    alt: 'Vani Vidyalaya award-winning students with trophies and certificates',
  },
  {
    id: 'slide-5',
    headline: 'Confidence Beyond the Classroom.',
    subheadline:
      'Annual sports meets, Silambam, Cricket, Karate, Yoga, Bharatanatyam, and vibrant student clubs.',
    image: '/assets/campus/sports-stage.webp',
    alt: 'Vani Vidyalaya annual sports day stage and parade',
  },
  {
    id: 'slide-6',
    headline: 'A Place to Dream, Discover & Grow.',
    subheadline:
      'Dedicated Physics, Chemistry, Biology, and Computer laboratories guiding inquisitive young minds.',
    image: '/assets/campus/sports.webp',
    alt: 'Vani Vidyalaya outdoor sports and athletic field',
  },
];

export const stats: StatItem[] = [
  { target: 100, suffix: '%', label: 'CBSE Pass Result', detail: 'Consistent board excellence' },
  { target: 491, suffix: '/500', label: 'Class X Top Score', detail: 'Outstanding school distinction' },
  { target: 24, suffix: '+', label: 'Years of Legacy', detail: 'Serving Chennai since 2002' },
  { target: 5, suffix: '+', label: 'Sister Institutions', detail: 'Meenakshi Group of Schools' },
];

export const gradeOptions = [
  'Pre-KG',
  'LKG',
  'UKG',
  'Grade I',
  'Grade II',
  'Grade III',
  'Grade IV',
  'Grade V',
  'Grade VI',
  'Grade VII',
  'Grade VIII',
  'Grade IX',
  'Grade X',
  'Grade XI (Science)',
  'Grade XI (Commerce)',
  'Grade XII (Science)',
  'Grade XII (Commerce)',
];

export const chairmanData = {
  eyebrow: "From the Chairman's Desk",
  name: 'Dr. G. Ra. Gokul',
  designation: 'Chairman & Managing Director',
  organization: 'Vani Vidyalaya · Meenakshi Group of Institutions',
  message:
    'Education is not merely the pursuit of academic scores; it is the quiet sculpting of character, compassion, and resilience.',
  subMessage:
    'Guided by the timeless principles of our founder trustees under the Meenakshi Ammal Trust, we remain dedicated to nurturing generations of scholars who balance heritage with global readiness.',
  photo: '/assets/leadership/chairman-gokul.webp',
};

export const founderTrustees: TrusteeItem[] = [
  {
    name: 'Late Smt. D. Meenakshi Ammal',
    designation: 'Founder Chairperson',
    quote:
      'An eternal and inspirational soul whose timeless vision laid the foundation for generations of educational achievement.',
    photo: '/assets/leadership/meenakshi-ammal.webp',
  },
  {
    name: 'Late Shri. A. N. Radhakrishnan',
    credentials: 'M.A., D.Com.',
    designation: 'Founder Managing Trustee',
    quote:
      'An unshakable, eminent personality whose integrity built the enduring reputation and goodwill of the institution.',
    photo: '/assets/leadership/radhakrishnan.webp',
  },
  {
    name: 'Mrs. R. Gomathi',
    designation: 'Founder Trustee',
    quote:
      'An astute and energetic front-runner whose steadfast leadership drives the continual evolution of the institution.',
    photo: '/assets/leadership/gomathi.webp',
  },
];

export const programs: ProgramItem[] = [
  {
    number: '01',
    gradeRange: 'Pre-KG to Grade V',
    title: 'Foundational & Primary',
    description:
      'Activity-led learning built on joyful storytelling, strong literacy, numeracy, classical arts, and timeless values that nurture confident young learners.',
    tags: ['Activity Learning', 'Phonics', 'Values & Care'],
    image: '/assets/gallery/bharatanatyam.webp',
    alt: 'Bharatanatyam and cultural learning at Vani Vidyalaya primary wing',
  },
  {
    number: '02',
    gradeRange: 'Grades VI to VIII',
    title: 'Middle School',
    description:
      'Bridging curiosity with structured inquiry across Science, Mathematics, Languages, Humanities, library research, and experiential robotics projects.',
    tags: ['Conceptual Depth', 'Library Culture', 'Debate & Clubs'],
    image: '/assets/campus/library.webp',
    alt: 'Vani Vidyalaya students reading inside the school library',
  },
  {
    number: '03',
    gradeRange: 'Grades IX to XII',
    title: 'Senior Secondary',
    description:
      'Focused CBSE board preparation paired with experienced faculty mentorship, modern Science laboratories, Commerce streams, and career guidance.',
    tags: ['Board Excellence', 'Science & Commerce', 'Career Mentoring'],
    image: '/assets/campus/chemistry-lab.webp',
    alt: 'Senior secondary students conducting experiments in the chemistry lab',
  },
  {
    number: '04',
    gradeRange: 'All Wings',
    title: 'STEM, NCC & Athletics',
    description:
      'Dedicated Physics, Chemistry, Biology, and Computer labs alongside NCC cadet training, Silambam, Karate, Cricket, Yoga, and cultural festivals.',
    tags: ['Computer Labs', 'NCC & Parade', 'Sports Mastery'],
    image: '/assets/campus/computer-lab.webp',
    alt: 'Students practicing coding in the Vani Vidyalaya computer lab',
  },
];

export const upcomingEvents: EventItem[] = [
  {
    day: '14',
    month: 'Jan',
    year: '2027',
    title: 'Pongal & Harvest Festival Celebration',
    category: 'Cultural',
    venue: 'Main Courtyard',
    description: 'Traditional harvest joy, folk arts, kolam displays, and gratitude across campus.',
  },
  {
    day: '26',
    month: 'Jan',
    year: '2027',
    title: '78th Republic Day Parade & Flag Hoisting',
    category: 'Ceremony',
    venue: 'Parade Ground',
    description: 'NCC guard of honour, house march past, patriotic choir, and student addresses.',
  },
  {
    day: '08',
    month: 'Feb',
    year: '2027',
    title: 'Annual Sports & Athletics Meet',
    category: 'Sports',
    venue: 'Sports Arena',
    description: 'Track finals, relay championships, Silambam & Karate demonstrations, and trophies.',
  },
  {
    day: '20',
    month: 'Feb',
    year: '2027',
    title: 'Cyberbots STEM & Robotics Expo',
    category: 'Academics',
    venue: 'Innovation Hall',
    description: 'Student-built robotics prototypes, coding showcases, and science lab exhibitions.',
  },
];

// 12 framed highlights arranged across the interactive brick-wall museum gallery
export const galleryWallItems: GalleryAwardItem[] = [
  {
    id: 1,
    title: 'Annual Achievers & Board Toppers',
    year: '2026',
    blurb: 'Celebrating 100% CBSE pass results with 491/500 Class X highest score and inter-school trophies.',
    image: '/assets/campus/achievers.webp',
    left: 240,
    top: 260,
    width: 520,
    height: 360,
    ornate: true,
  },
  {
    id: 2,
    title: 'National Roller Skating Honour',
    year: '2026',
    blurb: 'Vani Vidyalaya students proudly clinched podium medals at national-level roller skating championships.',
    image: '/assets/news/skating.webp',
    left: 880,
    top: 220,
    width: 490,
    height: 360,
    ornate: true,
  },
  {
    id: 3,
    title: 'Cyberbots Robotics Showcase',
    year: '2026',
    blurb: 'Young innovators demonstrated working robotics and coding solutions to parents and visiting educators.',
    image: '/assets/news/cyberbots.webp',
    left: 1490,
    top: 250,
    width: 480,
    height: 350,
  },
  {
    id: 4,
    title: 'Republic Day Parade & NCC',
    year: '2026',
    blurb: 'Inspiring discipline, unity, and patriotism through our ceremonial house march past and flag hoisting.',
    image: '/assets/news/republic-day.webp',
    left: 2090,
    top: 230,
    width: 500,
    height: 360,
    ornate: true,
  },
  {
    id: 5,
    title: 'Bharatanatyam Classical Heritage',
    year: '2026',
    blurb: 'Dedicated classical dance training cultivating poise, rhythm, and appreciation for Tamil cultural arts.',
    image: '/assets/gallery/bharatanatyam.webp',
    left: 250,
    top: 760,
    width: 480,
    height: 350,
  },
  {
    id: 6,
    title: 'Silambam Martial Art Tradition',
    year: '2026',
    blurb: 'Mastering Tamil Nadu’s iconic martial art form to build agility, focus, and cultural pride.',
    image: '/assets/gallery/silambam.webp',
    left: 860,
    top: 730,
    width: 510,
    height: 360,
    ornate: true,
  },
  {
    id: 7,
    title: 'Annual Sports Meet & Athletics',
    year: '2026',
    blurb: 'Energetic track and field championships nurturing teamwork, resilience, and true sportsmanship.',
    image: '/assets/campus/sports-stage.webp',
    left: 1490,
    top: 740,
    width: 490,
    height: 360,
  },
  {
    id: 8,
    title: 'Cricket & Outdoor Coaching',
    year: '2026',
    blurb: 'Structured net practice and match mentorship building poised, strategic young athletes.',
    image: '/assets/gallery/cricket.webp',
    left: 2100,
    top: 750,
    width: 480,
    height: 350,
  },
  {
    id: 9,
    title: 'March Past & Leadership',
    year: '2026',
    blurb: 'Student house captains leading with pride and synchronized precision on the school parade ground.',
    image: '/assets/gallery/march-past.webp',
    left: 260,
    top: 1250,
    width: 500,
    height: 360,
  },
  {
    id: 10,
    title: 'Karate & Self-Defence',
    year: '2026',
    blurb: 'Regular dojo sessions fostering mental focus, strength, and confident self-defence skills.',
    image: '/assets/gallery/karate.webp',
    left: 890,
    top: 1240,
    width: 490,
    height: 350,
    ornate: true,
  },
  {
    id: 11,
    title: 'Yoga & Mindful Wellness',
    year: '2026',
    blurb: 'Daily breathwork and posture practice supporting calm concentration and balanced student wellbeing.',
    image: '/assets/gallery/yoga.webp',
    left: 1500,
    top: 1260,
    width: 480,
    height: 340,
  },
  {
    id: 12,
    title: 'Vocal Music & Choir',
    year: '2026',
    blurb: 'Encouraging creative harmony, vocal training, and confident stage presence across school festivals.',
    image: '/assets/gallery/singing.webp',
    left: 2100,
    top: 1240,
    width: 490,
    height: 360,
    ornate: true,
  },
];

export const newsItems: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Diwali Celebrations 2026 at Vani Vidyalaya',
    date: '29 October, 2026',
    category: 'Festival',
    excerpt:
      'The festival of lights was celebrated with cultural melodies, eco-friendly awareness campaigns, and joyful camaraderie across every wing of our K.K. Nagar campus.',
    image: '/assets/news/diwali.png',
    alt: 'Diwali celebrations at Vani Vidyalaya',
  },
  {
    id: 'news-2',
    title: 'Ayudha & Saraswathi Poojai 2026',
    date: '19 October, 2026',
    category: 'Cultural',
    excerpt:
      'Students and faculty gathered in traditional warmth to invoke blessings of wisdom, learning, and prosperity.',
    image: '/assets/news/ayudha-pooja.png',
    alt: 'Ayudha and Saraswathi Poojai celebration at Vani Vidyalaya',
  },
  {
    id: 'news-3',
    title: 'World Students’ Day Tribute',
    date: '15 October, 2026',
    category: 'Academic',
    excerpt:
      'Inspiring sessions celebrating Dr. A. P. J. Abdul Kalam’s vision for curious, resilient young learners.',
    image: '/assets/news/students-day.png',
    alt: 'World Students Day celebration at Vani Vidyalaya',
  },
  {
    id: 'news-4',
    title: 'Teachers’ Day 2026',
    date: '05 September, 2026',
    category: 'Celebration',
    excerpt:
      'Students honoured our dedicated educators with heartfelt speeches, dances, and tributes celebrating mentorship.',
    image: '/assets/news/teachers-day.webp',
    alt: 'Teachers Day celebration at Vani Vidyalaya',
  },
  {
    id: 'news-5',
    title: 'Onam Festivities & Floral Pookkalam',
    date: '26 August, 2026',
    category: 'Cultural',
    excerpt:
      'Vibrant floral pookalam designs and traditional music brought harmony and festive spirit across campus.',
    image: '/assets/news/onam.webp',
    alt: 'Onam celebration at Vani Vidyalaya',
  },
  {
    id: 'news-6',
    title: 'Gandhi Jayanthi & Vijayadhasami',
    date: '02 October, 2026',
    category: 'Tradition',
    excerpt:
      'Observing timeless values of peace, truth, and auspicious new beginnings for young scholars.',
    image: '/assets/news/vijayadhasami.png',
    alt: 'Vijayadhasami admissions celebration at Vani Vidyalaya',
  },
];

export const sisterInstitutions: SisterInstitution[] = [
  {
    name: 'Arulmigu Meenakshi Amman Hr. Sec. School',
    shortCode: 'AMAHSS',
    since: 'Since 1983',
    location: 'Chennai',
    logo: '/assets/logos/amahss.png',
  },
  {
    name: 'Meenakshi Ammal Matric Hr. Sec. School',
    shortCode: 'MAMHSS',
    since: 'Since 1993',
    location: 'Uthiramerur',
    logo: '/assets/logos/mamhss.png',
  },
  {
    name: 'Arulmigu Meenakshi Amman Public School',
    shortCode: 'AMAPS',
    since: 'Since 2013',
    location: 'Chennai',
    logo: '/assets/logos/amaps.png',
  },
  {
    name: 'Meenakshi Ammal Global School',
    shortCode: 'MAGS',
    since: 'Since 2015',
    location: 'Uthiramerur',
    logo: '/assets/logos/mags.png',
  },
  {
    name: 'Kanchi Vani Vidyalaya',
    shortCode: 'KVV',
    since: 'Since 2016',
    location: 'Enathur, Kanchipuram',
    logo: '/assets/logos/kvvs.png',
  },
];

export const facilities: FacilityItem[] = [
  {
    number: '01',
    title: 'Physics Laboratory',
    category: 'Science Wing',
    description: 'Optics, electricity, and mechanics workbenches guiding hands-on senior secondary discovery.',
    image: '/assets/campus/physics-lab.webp',
    alt: 'Vani Vidyalaya physics laboratory',
  },
  {
    number: '02',
    title: 'Chemistry Laboratory',
    category: 'Science Wing',
    description: 'Well-ventilated analytical stations designed for safe titration, synthesis, and practical mastery.',
    image: '/assets/campus/chemistry-lab.webp',
    alt: 'Vani Vidyalaya chemistry laboratory',
  },
  {
    number: '03',
    title: 'Biology Laboratory',
    category: 'Life Sciences',
    description: 'Rich specimen collections and microscopes nurturing scientific observation and curiosity.',
    image: '/assets/campus/biology-lab.webp',
    alt: 'Vani Vidyalaya biology laboratory',
  },
  {
    number: '04',
    title: 'Computer & IT Lab',
    category: 'Digital Wing',
    description: 'Modern computing stations supporting coding, logic building, and Cyberbots robotics challenges.',
    image: '/assets/campus/computer-lab.webp',
    alt: 'Vani Vidyalaya computer lab',
  },
  {
    number: '05',
    title: 'Central Library',
    category: 'Knowledge Hub',
    description: 'A quiet reading hall stocked with CBSE references, journals, encyclopedias, and fiction.',
    image: '/assets/campus/library.webp',
    alt: 'Vani Vidyalaya central library',
  },
  {
    number: '06',
    title: 'Sports Arena & Grounds',
    category: 'Athletics',
    description: 'Expansive outdoor grounds for cricket, athletics, march past parades, and annual meets.',
    image: '/assets/campus/sports.webp',
    alt: 'Vani Vidyalaya sports ground',
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: 'Mrs. Sneha Sathiyan',
    designation: 'Parent of Sri Divani Rajiv, Class II-F',
    quote:
      'I am grateful to the school for providing a warm and supportive learning environment for my child. Our class teacher is patient, kind, and encourages every learner with genuine care.',
    photo: '/assets/testimonials/tes1.webp',
  },
  {
    name: 'Mr. Ilavarasu',
    designation: 'Parent of Swaminathan, Class II-A',
    quote:
      'We are very happy with our child’s steady progress after joining Vani Vidyalaya. His communication skills, curiosity, and self-confidence have improved remarkably.',
    photo: '/assets/testimonials/tes2.webp',
  },
  {
    name: 'Mrs. Kalaivani',
    designation: 'Parent of Magizh Sadhana, Class II-D',
    quote:
      'Vani Vidyalaya Senior Secondary & Junior College offers balanced academics and values. My child has flourished in studies, communication, and stage confidence.',
    photo: '/assets/testimonials/tes3.webp',
  },
  {
    name: 'Mr. Aravindhan Natarajan',
    designation: 'Alumnus · Batch of 2016',
    quote:
      'The strong conceptual grounding and disciplined mentorship from our CBSE faculty shaped my engineering journey and instilled lifelong integrity.',
    photo: '/assets/testimonials/tes4.webp',
  },
  {
    name: 'Dr. Aadhan',
    designation: 'Alumnus · Batch of 2014',
    quote:
      'From science laboratories to cultural stages, Vani Vidyalaya gave me the confidence to dream big and stay rooted in compassion and service.',
    photo: '/assets/testimonials/tes5.webp',
  },
];

export const faqs = [
  {
    q: 'Which grades and streams are offered at Vani Vidyalaya?',
    a: 'Admissions are open from Pre-KG through Grade XII under CBSE (Affiliation No. 1930186), offering both Science and Commerce streams.',
  },
  {
    q: 'Can parents visit the campus before applying?',
    a: 'Yes. Guided campus tours are conducted Monday to Saturday from 9:00 AM to 4:00 PM at No. 12, Vembuliamman Koil Street, K.K. Nagar West, Chennai.',
  },
  {
    q: 'What co-curricular and sports opportunities are available?',
    a: 'Students participate in NCC, Silambam, Karate, Yoga, Cricket, Roller Skating, Bharatanatyam, Vocal Music, and Cyberbots robotics clubs.',
  },
  {
    q: 'What documents are required for admission?',
    a: 'Birth Certificate, Aadhaar copy, passport-size photographs, previous academic report card, and Transfer Certificate (for Grade I and above).',
  },
];
