import logoImg from '../images/fee81c54-a869-40d0-b04a-ed80eeee4070.webp';
import weddingStageGrand from '../images/7dc61888-fe66-403a-9079-1c2419542458.webp';
import weddingStageCircle from '../images/5a035162-2dc0-4338-a2b5-029b2b0a505b.webp';
import weddingStageChaise from '../images/094583bd-c32e-4056-9817-4494787e2fee.webp';
import weddingArchGold from '../images/a1430b15-c65e-4fdc-9ae0-e2124c3827c1.webp';
import photographyRings from '../images/7d022dca-d8ed-43b6-81e9-6d2b2486fad6.webp';
import birthdayBalloon from '../images/f9e782c2-b5ac-43b7-8a97-4b22d15f1043.webp';
import birthdayButterfly from '../images/cb196b43-d373-453e-a0b0-6983eb4ac500.webp';
import birthdayRoyal from '../images/3bbd5a81-30b8-4c3d-b605-422695a88765.webp';
import birthdayDino from '../images/2948deeb-a504-448a-965a-ca4384414c3f.webp';
import birthdayCrimson25 from '../images/3d66998e-c585-4da3-a539-252b7ee2ec52.webp';
import birthdaySequin from '../images/dfa12727-72ee-4101-97aa-fc69e1df7c57.webp';
import themeOutdoorCanopy from '../images/be9f0cd0-8221-47fb-b507-83cbea0dd2ca.webp';
import occasionRosePetals from '../images/d1702dc6-180d-4f49-b482-f3ee372665cd.webp';
import servicesHeroImg from '../images/services-hero.webp';
import contactHeroImg from '../images/contact-hero.webp';

export const BRAND_CONFIG = {
  name: 'TT Events & Marketing',
  shortName: 'TT Events',
  tagline: 'Feel This Sweet Moment.',
  founder: 'Vignesh',
  established: '2017',
  location: 'Ramapuram, Chennai, Tamil Nadu',
  logoSrc: logoImg,
  contact: {
    phoneDisplay: '+91 70102 40731',
    phoneHref: 'tel:+917010240731',
    whatsappUrl:
      'https://wa.me/917010240731?text=Hello%20TT%20Events%20%26%20Marketing%2C%20I%20would%20like%20to%20enquire%20about%20planning%20an%20event.',
    address:
      'No,1, 1, 5th Cross St, Venkateshwara Nagar, Ramapuram, Chennai, Tamil Nadu 600116',
    hours: '8:30 AM – 8:00 PM (Daily)',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3694.7442674398008!2d80.1734742!3d13.030996400000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5261349f728357%3A0xc7986828b866268c!2sTT%20Events%20%26%20Marketing!5e1!3m2!1sen!2sin!4v1797598371645!5m2!1sen!2sin',
    mapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=TT+Events+%26+Marketing+13.0309964,80.1734742',
    email: 'tteventsg@gmail.com',
    emailHref: 'mailto:tteventsg@gmail.com',
    formEndpoint: '',
  },
  socials: [
    { label: 'Instagram', status: 'Pending verified profile link' },
    { label: 'Facebook', status: 'Pending verified profile link' },
    { label: 'YouTube', status: 'Pending verified profile link' },
  ],
};

export const NAV_LINKS = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT', path: '/about' },
  { label: 'PORTFOLIO', path: '/portfolio' },
  { label: 'SERVICES', path: '/services' },
  { label: 'CONTACT', path: '/contact' },
];

export interface ServiceCategory {
  id: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  isSampleImage?: boolean;
  highlights: string[];
}

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'event-management',
    eyebrow: '01 / Planning & Design',
    title: 'Event Management',
    shortDescription:
      'Thoughtfully orchestrated weddings, corporate gatherings, milestone celebrations, and bespoke event decorations.',
    fullDescription:
      'From intimate family milestones to grand multi-day celebrations, we oversee concept development, floral and stage styling, vendor coordination, and seamless on-site execution.',
    image: weddingStageGrand,
    imageAlt: 'Grand floral wedding stage designed by TT Events & Marketing',
    highlights: [
      'Weddings and engagements',
      'Corporate events and conferences',
      'Birthday celebrations',
      'Baby showers',
      'Anniversary parties',
      'Theme parties',
      'Religious events',
      "Children's parties",
      'School events',
      'Retirement parties',
      'Quinceañera',
      'Bar and Bat Mitzvah',
      'Event decorations',
    ],
  },
  {
    id: 'professional-photography',
    eyebrow: '02 / Visual Storytelling',
    title: 'Professional Photography',
    shortDescription:
      'Timeless photography capturing genuine emotion, refined details, and the atmosphere of every celebration.',
    fullDescription:
      'Every celebration holds fleeting moments worth preserving. Our photography coverage focuses on natural elegance, candid emotion, and polished event documentation.',
    image: photographyRings,
    imageAlt: 'Wedding ring exchange detail captured by TT Events & Marketing',
    highlights: [
      'Wedding photography',
      'Corporate event photography',
      'Birthday and celebration photography',
      'Special occasion photography',
    ],
  },
  {
    id: 'catering-services',
    eyebrow: '03 / Hospitality',
    title: 'Catering Services',
    shortDescription:
      'Curated hospitality and dining presentations tailored to weddings, corporate events, and private celebrations.',
    fullDescription:
      'Thoughtful hospitality is at the heart of every memorable gathering. We coordinate catering services that complement the tone, scale, and cultural traditions of your occasion.',
    image:
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=85&w=1200',
    imageAlt: 'Refined banquet table setting and catering presentation (Sample inspiration)',
    isSampleImage: true,
    highlights: [
      'Wedding catering',
      'Corporate catering',
      'Birthday and private event catering',
      'Special occasion catering',
    ],
  },
];

export const HOME_SERVICE_HIGHLIGHTS: Record<string, string[]> = {
  'event-management': [
    'Wedding and engagement planning',
    'Birthday and anniversary celebrations',
    'Corporate events and conferences',
    'Baby showers and theme parties',
    'Religious and cultural events',
    "Children's and school events",
    'Event decorations and planning',
  ],
  'professional-photography': [
    'Photography for weddings',
    'Special occasions',
    'Corporate events',
    'Event memories and celebrations',
  ],
  'catering-services': [
    'Catering for weddings',
    'Corporate gatherings',
    'Birthday celebrations',
    'Special occasions',
  ],
};

export type PortfolioCategory =
  | 'All Events'
  | 'Weddings'
  | 'Corporate Events'
  | 'Birthday Celebrations'
  | 'Theme Events'
  | 'Special Occasions';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All Events',
  'Weddings',
  'Corporate Events',
  'Birthday Celebrations',
  'Theme Events',
  'Special Occasions',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Events'>;
  image: string;
  description: string;
  details: string[];
  isSampleInspiration: boolean;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'tt-wedding-1',
    title: 'Grand Floral Reception Stage',
    category: 'Weddings',
    image: weddingStageGrand,
    description:
      'Layered floral garlands, ivory and crimson drapery, and illuminated carved golden pillars crafted for a wedding reception in Chennai.',
    details: ['Floral Stage Design', 'Custom Drapery & Lighting', 'Wedding Reception'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-wedding-2',
    title: 'Circular Botanical Arch & Seating',
    category: 'Weddings',
    image: weddingStageCircle,
    description:
      'Lush circular rose and orchid arch paired with warm pendant bulbs and classic tufted reception seating.',
    details: ['Botanical Arch', 'Warm Pendant Lighting', 'Stage Styling'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-birthday-1',
    title: 'Up Up & Away First Birthday',
    category: 'Birthday Celebrations',
    image: birthdayBalloon,
    description:
      'Custom hot-air balloon themed first birthday celebration with organic balloon garlands and illuminated marquee lettering.',
    details: ['Custom Theme Backdrop', 'Balloon Styling', 'Marquee Letters'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-theme-1',
    title: 'Candlelit Outdoor Floral Canopy',
    category: 'Theme Events',
    image: themeOutdoorCanopy,
    description:
      'Intimate outdoor evening setup featuring cascading wisteria blooms, rose-topped arches, and warm fairy light curtains.',
    details: ['Outdoor Canopy', 'Wisteria & Rose Styling', 'Evening Lighting'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-wedding-3',
    title: 'Golden Arch & Candlelight Stage',
    category: 'Weddings',
    image: weddingArchGold,
    description:
      'Architectural golden arch backdrop accented with hanging floral wreaths and vertical pillar candlelight.',
    details: ['Architectural Backdrop', 'Hanging Floral Hoops', 'Ambient Lighting'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-birthday-2',
    title: 'Enchanted Butterfly Garden',
    category: 'Birthday Celebrations',
    image: birthdayButterfly,
    description:
      'Vibrant botanical wall with custom butterfly wings, neon signage, pastel balloon columns, and personalized marquee letters.',
    details: ['Custom Neon & Backdrop', 'Pastel Balloon Garland', 'First Birthday'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-occasion-1',
    title: 'Rose Petal & Candlelight Surprise',
    category: 'Special Occasions',
    image: occasionRosePetals,
    description:
      'Romantic surprise celebration styled with hand-arranged crimson rose petals and warm candlelight.',
    details: ['Surprise Styling', 'Floral & Candle Decor', 'Private Celebration'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-birthday-3',
    title: 'Crimson Velvet 25th Celebration',
    category: 'Birthday Celebrations',
    image: birthdayCrimson25,
    description:
      'Outdoor evening milestone celebration with rich crimson drapery, fairy light curtains, and balloon columns.',
    details: ['Outdoor Stage', 'Drapery & Fairy Lights', 'Milestone Birthday'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-birthday-4',
    title: 'Royal Crown First Birthday',
    category: 'Birthday Celebrations',
    image: birthdayRoyal,
    description:
      'Regal crown monogram backdrop with floral numbers, pastel balloons, and illuminated stage lettering.',
    details: ['Monogram Backdrop', 'Stage Styling', 'Marquee Letters'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-birthday-5',
    title: 'Little Dino Adventure Setup',
    category: 'Theme Events',
    image: birthdayDino,
    description:
      'Playful sage-and-gold botanical theme party with custom cutouts, organic balloon arches, and marquee letters.',
    details: ['Custom Theme Cutouts', 'Sage & Gold Palette', 'Kids Celebration'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-wedding-4',
    title: 'Classic Chaise Floral Stage',
    category: 'Weddings',
    image: weddingStageChaise,
    description:
      'Warm ivory drapery with golden swags, vibrant floral garlands, and a classic carved chaise lounge.',
    details: ['Floral Canopy', 'Warm Curtain Lighting', 'Reception Decor'],
    isSampleInspiration: false,
  },
  {
    id: 'tt-birthday-6',
    title: 'Golden Sequin Milestone Stage',
    category: 'Birthday Celebrations',
    image: birthdaySequin,
    description:
      'Shimmering gold sequin backdrop framed by violet and gold balloon garlands with illuminated name letters.',
    details: ['Sequin Backdrop', 'Balloon Arch', 'Custom Lighting'],
    isSampleInspiration: false,
  },
  {
    id: 'sample-corp-1',
    title: 'Executive Conference & Gala',
    category: 'Corporate Events',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=85&w=1200',
    description:
      'Editorial inspiration for structured corporate conferences, keynote staging, and formal evening hospitality.',
    details: ['Sample Inspiration', 'Stage & AV Coordination', 'Guest Hospitality'],
    isSampleInspiration: true,
  },
];

export interface ClientReview {
  id: string;
  clientName: string;
  eventType: string;
  rating: number;
  reviewText: string;
  timeLabel: string;
}

export const VERIFIED_REVIEWS: ClientReview[] = [
  {
    id: 'rev-meena',
    clientName: 'Meena Mithun',
    eventType: 'Birthday Celebration · Decor, Catering & Photography',
    rating: 5,
    timeLabel: 'Google Review',
    reviewText:
      'We are much happy to celebrate our little princess birthday with TT events. Decoration was outstanding and food was delicious. We got all soft copy of the photographs on the very next day.',
  },
  {
    id: 'rev-bhoopathy',
    clientName: 'Bhoopathy',
    eventType: 'Marriage Event · Chennai',
    rating: 5,
    timeLabel: 'Google Review',
    reviewText:
      'We had a good experience with TT events for my marriage in Chennai. All things from their side were done perfectly and event was neatly handled by them without any queries! Thanks to the entire team for successfully conducting my marriage event.',
  },
  {
    id: 'rev-mohan',
    clientName: 'Mohan Balaji',
    eventType: 'Event Planning & Professional Photography',
    rating: 5,
    timeLabel: 'Google Review',
    reviewText:
      'We recently had a fantastic experience with TT Events! They handled our photoshoot beautifully and created a stunning photo album that we will cherish forever. The quality of their work is truly awesome, and they delivered everything right on time, just as promised.',
  },
  {
    id: 'demo-1',
    clientName: 'Sample Client — Demo Review',
    eventType: 'Wedding Reception · Demo Placeholder',
    rating: 5,
    timeLabel: 'Demo Review',
    reviewText:
      'Sample review slot: From floral stage styling to guest coordination, every detail of the evening felt warm, organized, and effortlessly memorable.',
  },
  {
    id: 'demo-2',
    clientName: 'Sample Client — Demo Review',
    eventType: 'Corporate Gathering · Demo Placeholder',
    rating: 5,
    timeLabel: 'Demo Review',
    reviewText:
      'Sample review slot: Seamless scheduling, thoughtful hospitality, and polished event photography that captured our annual gathering beautifully.',
  },
  {
    id: 'demo-3',
    clientName: 'Sample Client — Demo Review',
    eventType: 'Milestone Celebration · Demo Placeholder',
    rating: 5,
    timeLabel: 'Demo Review',
    reviewText:
      'Sample review slot: Attentive planning and creative decor transformed our family celebration into an evening everyone still talks about.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Creative Event Planning',
    description:
      'Thoughtful concepts tailored to your occasion, blending aesthetic restraint with warm hospitality.',
  },
  {
    title: 'Attention to Every Detail',
    description:
      'From floral placements to guest flow, every element is planned with care and precision.',
  },
  {
    title: 'Event Management & Coordination',
    description:
      'Structured timelines and calm on-site coordination so you can be fully present with your guests.',
  },
  {
    title: 'Complete Celebration Services',
    description:
      'Seamless integration of event management, professional photography, and catering under one roof.',
  },
];

export const HERO_IMAGE = weddingStageGrand;
export const ABOUT_INTRO_IMAGE = weddingStageCircle;
export const SERVICES_HERO_IMAGE = servicesHeroImg;
export const CONTACT_HERO_IMAGE = contactHeroImg;
