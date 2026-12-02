export interface PhoneLine {
  id: string;
  label: string;
  display: string;
  rawDigits: string;
  telHref: string;
  note: string;
}

export interface BrandPillar {
  label: string;
  title: string;
  detail: string;
}

export interface CateringService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  whatsappMessage: string;
}

export interface VerifiedReviewHighlight {
  id: string;
  source: string;
  rating: string;
  title: string;
  summary: string;
  focusTag: string;
}

export const BRAND = {
  name: 'MSK Shahul Bhai Biryani',
  shortName: 'MSK Shahul Bhai',
  cateringBrand: 'MSK Catering Service',
  establishedYear: '2016',
  heritageTagline: 'A Decade of Flavour. A Tradition of Trust.',
  heroHeadline: 'THE ART OF AUTHENTIC BIRYANI',
  heroSubheadline: 'A tradition of flavour, crafted with passion.',
  heroBridge: 'The Taste That Brings Everyone Together.',
  domain: 'mskshahulbhaibiriyani.com',
  websiteUrl: 'https://www.mskshahulbhaibiriyani.com',
  email: 'mskshahulbhaibiriyani@gmail.com',
  instagramUrl: 'https://www.instagram.com/msk_shahul_bhai_biryani',
  instagramHandle: '@msk_shahul_bhai_biryani',
  logoWebp: '/images/msk-shahul-bhai-biryani-logo.webp',
  logoPng: '/images/msk-shahul-bhai-biryani-logo.png',
  orderingNotice:
    'MSK Shahul Bhai Biryani does not currently offer online ordering or delivery. Guests visit the restaurant in person and order directly, or connect on WhatsApp for event catering and bulk enquiries.',
} as const;

export const PHONE_LINES: PhoneLine[] = [
  {
    id: 'line-1',
    label: 'Phone Line 01',
    display: '+91 78678 13000',
    rawDigits: '917867813000',
    telHref: 'tel:+917867813000',
    note: 'Primary Call & WhatsApp Number · General Dining & Catering',
  },
  {
    id: 'line-2',
    label: 'Phone Line 02',
    display: '+91 78678 14000',
    rawDigits: '917867814000',
    telHref: 'tel:+917867814000',
    note: 'Direct Restaurant & Bulk Order Line',
  },
];

export function buildWhatsAppUrl(
  message = 'Hello MSK Shahul Bhai Biryani, I would like to enquire.',
  digits = PHONE_LINES[0].rawDigits
): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const BRAND_STORY = {
  eyebrow: `Since ${BRAND.establishedYear} · Melapalayam, Tirunelveli`,
  title: 'A Decade of Taste,',
  accentWord: 'Tradition & Trust',
  closingStatement: 'MSK Shahul Bhai Biryani – A Decade of Flavour. A Tradition of Trust.',
  shortSummary:
    'Since 2016, MSK Shahul Bhai Biryani has grown through dedication, consistency, and customer trust — bringing families and friends together across Tirunelveli around signature biryanis, evening Arabian-style Mandi, speciality gravies, grilled dishes, and event catering.',
  paragraphs: [
    'Since 2016, MSK Shahul Bhai Biryani has been serving food lovers with a passion for flavour, quality and memorable dining experiences. What began as a journey driven by a love for authentic biryani and delicious food has grown into a name built on dedication, consistency and the trust of our customers. For nearly a decade, we have believed that great food is more than just a meal – it is a way of bringing people together, creating happiness and making every occasion memorable.',
    'At MSK Shahul Bhai Biryani, we take pride in preparing dishes that bring together rich spices, authentic flavours and the joy of sharing good food. From our signature biryanis and Arabian-style Mandi to our speciality gravies, grilled dishes and flavourful rice varieties, every offering is inspired by our commitment to taste and customer satisfaction. We strive to make every meal an experience worth remembering, whether you are visiting with friends, enjoying a family gathering or celebrating a special occasion.',
    'Over the years, the appreciation and support of our customers have been an important part of our journey. Their trust inspires us to continue improving, serving with care and maintaining the passion that has been with us since the beginning. We also extend our food experience beyond the restaurant through bulk orders and catering services for weddings, celebrations, gatherings and special events.',
    'As we move forward, our vision remains simple – to serve delicious food, welcome every customer with warmth and continue building a legacy of flavour, quality and trust.',
  ],
  pillars: [
    {
      label: 'Since 2016',
      title: 'Nearly a Decade of Trust',
      detail: 'A name built on dedication, consistency, and customer appreciation since 2016.',
    },
    {
      label: 'Authentic Kitchen',
      title: 'Flavour & Variety',
      detail: 'Signature biryanis, Arabian-style Mandi, speciality gravies, grilled dishes, and rice varieties.',
    },
    {
      label: 'For Every Occasion',
      title: 'Dining & Celebration Catering',
      detail: 'Warm restaurant hospitality plus bulk biryani orders and catering for weddings and special events.',
    },
  ] as BrandPillar[],
};

export const CATERING_SERVICES: CateringService[] = [
  {
    id: 'marriage',
    title: 'Marriage Functions',
    subtitle: 'Traditional Hospitality',
    description:
      'Authentic celebratory biryani and accompaniments prepared fresh for marriage functions across Melapalayam and Tirunelveli.',
    whatsappMessage: 'Hello MSK Shahul Bhai Biryani, I would like to enquire about catering for a Marriage Function.',
  },
  {
    id: 'wedding',
    title: 'Wedding Catering',
    subtitle: 'Grand Celebrations',
    description:
      'Dedicated wedding catering by MSK Catering Service built around authentic taste, consistent aroma, and warm guest hospitality.',
    whatsappMessage: 'Hello MSK Shahul Bhai Biryani, I would like to enquire about Wedding Catering.',
  },
  {
    id: 'family',
    title: 'Family Functions',
    subtitle: 'Close Gatherings',
    description:
      'Thoughtfully prepared meals for family milestones, home gatherings, and special celebration dinners.',
    whatsappMessage: 'Hello MSK Shahul Bhai Biryani, I would like to enquire about catering for a Family Function.',
  },
  {
    id: 'celebrations',
    title: 'Celebrations',
    subtitle: 'Every Milestone',
    description:
      'Festive occasions, receptions, and celebratory gatherings served with authentic biryani, Mandi, and specialities.',
    whatsappMessage: 'Hello MSK Shahul Bhai Biryani, I would like to enquire about catering for a Celebration.',
  },
  {
    id: 'event',
    title: 'Event Catering',
    subtitle: 'Tailored Service',
    description:
      'Coordinated event catering arrangements across Tirunelveli discussed directly with our team to match your occasion.',
    whatsappMessage: 'Hello MSK Shahul Bhai Biryani, I would like to enquire about Event Catering.',
  },
  {
    id: 'bulk',
    title: 'Bulk Biryani Orders',
    subtitle: 'Direct Kitchen Enquiry',
    description:
      'Bulk biryani orders prepared fresh to discuss directly on WhatsApp or phone for events and gatherings.',
    whatsappMessage: 'Hello MSK Shahul Bhai Biryani, I would like to enquire about a Bulk Biryani Order.',
  },
];

// Grounded strictly in verified public directory & community summaries (Justdial 4.9/5 rating) without inventing fictional individuals.
export const VERIFIED_REVIEW_HIGHLIGHTS: VerifiedReviewHighlight[] = [
  {
    id: 'justdial-rating',
    source: 'Justdial Verified Listing · Melapalayam',
    rating: '4.9 / 5',
    title: 'Consistent Dum Biryani Taste',
    summary:
      'Guests and local reviewers highlight the signature dum biryani flavour, balanced spice craft, and reliable quality maintained across daily dining and special occasions.',
    focusTag: 'Dum Biryani Craft',
  },
  {
    id: 'catering-scale',
    source: 'Community & Event Feedback · Tirunelveli',
    rating: '500–5,000+ Guests',
    title: 'Trusted for Grand Weddings & Functions',
    summary:
      'MSK Catering Service (Master Samayal Kulu) is widely commended for punctual bulk preparation, traditional deg cooking, and seamless handling of large family and wedding feasts.',
    focusTag: 'Wedding & Bulk Catering',
  },
  {
    id: 'evening-mandi',
    source: 'Local Diners · Melapalayam, Tirunelveli',
    rating: '6:30 PM Onwards',
    title: 'Signature Evening Mandi & Non-Veg Spread',
    summary:
      'Diners appreciate the freshly prepared Arabian-style Mandi served each evening alongside Malabar Chukka, Agni gravies, and charcoal-grilled specialities.',
    focusTag: 'Evening Mandi & Grills',
  },
];
