export interface DirectorProfile {
  name: string;
  role: string | null;
  bio: string | null;
  photoUrl: string | null;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  context?: string;
}

export interface SiteConfig {
  brandName: string;
  legalName: string;
  abn: string;
  acn: string;
  tagline: string;
  /** Path to the client's logo image file (e.g. /chavivcare-logo.png in public/).
   *  If null or unable to load, BrandLogo displays "ChavivCare" as text. */
  logoSrc: string | null;
  phoneDisplay: string;
  phoneHref: string;
  /** While null, every email link and address is hidden across the site. */
  email: string | null;
  officeAddress: string;
  officeSuburb: string;
  officeMapSearchUrl: string;
  /** Days are not confirmed yet; do not add days until confirmed. */
  officeHours: string;
  supportHours: string;
  serviceArea: string;
  directors: DirectorProfile[];
  social: {
    /** While null, Facebook icon and link are hidden. */
    facebook: string | null;
    /** While null, Instagram icon and link are hidden. */
    instagram: string | null;
  };
  /** Set to true only once submitContactEnquiry really delivers messages. */
  contactFormConnected: boolean;
  /** While "pending", show registrationPendingText in the FAQ and footer. */
  registrationStatus: 'pending' | 'registered';
  registrationPendingText: string;
  /** While false, Supported independent living (SIL) must not appear anywhere on the site. */
  showSIL: boolean;
  /** Testimonials section renders nothing while this list is empty. */
  testimonials: TestimonialItem[];
  mission: string[];
  vision: string;
  values: Array<{
    name: string;
    inPractice: string;
  }>;
  acknowledgementOfCountry: string;
  emergencyNotice: string;
  ndisCommission: {
    name: string;
    phoneDisplay: string;
    phoneHref: string;
    websiteDisplay: string;
    websiteHref: string;
  };
  /** Optional photo URLs to swap in for the flat SVG illustrations later. */
  illustrations: {
    heroPhotoUrl: string | null;
    aboutPhotoUrl: string | null;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'ChavivCare',
  legalName: 'Chavivcare Pty Ltd',
  abn: '17 696 030 823',
  acn: '696 030 823',
  tagline: 'Empowering you to thrive',
  // Place the client logo image at /public/chavivcare-logo.png or update this path.
  logoSrc: '/chavivcare-logo.png',
  phoneDisplay: '0479 056 955',
  phoneHref: 'tel:+61479056955',
  email: null,
  officeAddress: 'Unit 6, 35 Abigail Street, Seven Hills NSW 2147',
  officeSuburb: 'Seven Hills',
  officeMapSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Unit+6%2C+35+Abigail+Street%2C+Seven+Hills+NSW+2147',
  officeHours: '9:00 am to 6:00 pm',
  supportHours: 'Support is available after hours and 24/7 if required',
  serviceArea: 'Greater Sydney and regional NSW',
  directors: [
    {
      name: 'Innocent Biradee',
      role: 'Director',
      bio: null,
      photoUrl: null,
    },
    {
      name: 'Yirabari Innocent Biradee',
      role: 'Director',
      bio: null,
      photoUrl: null,
    },
  ],
  social: {
    facebook: null,
    instagram: null,
  },
  contactFormConnected: false,
  registrationStatus: 'pending',
  registrationPendingText: 'Our application for NDIS registration is in progress.',
  showSIL: false,
  testimonials: [],
  mission: [
    'Empower, encourage and enable people with disability and people who are ageing to enhance their quality of life, with dignity and respect.',
    'Listen to what people expect of us, and aim to exceed it.',
    'Provide care that looks at the whole person.',
  ],
  vision:
    'A resilient and empowered community, working in partnership with people with disability so they can live a great life with choice.',
  values: [
    {
      name: 'Empowerment',
      inPractice: 'We support you to make your own choices and build skills at your own pace.',
    },
    {
      name: 'Dignity',
      inPractice: 'We protect your privacy, respect your boundaries and treat you as an individual.',
    },
    {
      name: 'Respect',
      inPractice: 'We listen carefully to your wishes, culture, routines and preferences.',
    },
    {
      name: 'Trust',
      inPractice: 'We show up when we say we will and communicate openly with you and your family.',
    },
    {
      name: 'Integrity',
      inPractice: 'We are honest about what we can provide and follow through on our commitments.',
    },
    {
      name: 'Innovation',
      inPractice: 'We look for practical, flexible ways to make everyday life easier and more enjoyable.',
    },
  ],
  acknowledgementOfCountry:
    'ChavivCare acknowledges the Traditional Custodians of the lands on which we live and work, and pays respect to Elders past and present.',
  emergencyNotice: 'ChavivCare is not an emergency service. In an emergency, call 000.',
  ndisCommission: {
    name: 'NDIS Quality and Safeguards Commission',
    phoneDisplay: '1800 035 544',
    phoneHref: 'tel:1800035544',
    websiteDisplay: 'ndiscommission.gov.au',
    websiteHref: 'https://www.ndiscommission.gov.au',
  },
  illustrations: {
    heroPhotoUrl: null,
    aboutPhotoUrl: null,
  },
};
