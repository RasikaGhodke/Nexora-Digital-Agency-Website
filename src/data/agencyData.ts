export const BRAND = {
  name: 'NEXORA Digital Agency',
  shortName: 'NEXORA',
  tagline: 'Building Brands for a Digital World.',
  altHeroStatement: 'Your Vision. Our Creativity. Digital Excellence.',
  founder: 'Rasika Ghodke',
  designation: 'Founder & Creative Director',
  location: 'Thane, Maharashtra, India',
  logoUrl: '/assets/aistudio/Sleek_Gold_Nexora_Agency_Logo-1_42d0e603.png',
  founderPhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.08.59_PM__1__18937963.jpeg',
  promoCardUrl: '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.08.59_PM_64332845.jpeg',
  whatsappNumberDisplay: '+91 7039120953',
  whatsappRawNumber: '917039120953',
  instagramUrl:
    'https://www.instagram.com/nexora.digitalagency17?avpt=YnN4dmNsbWFvam02',
  facebookUrl: 'https://www.facebook.com/share/1FywgyfaWy/',
  whatsappPrefilledMessage:
    'Hello NEXORA Digital Agency! I visited your website and would like to know more about your website development and digital services. Kindly share more details.',
  copyright: '© 2026 NEXORA Digital Agency. All Rights Reserved.',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? BRAND.whatsappPrefilledMessage;
  return `https://wa.me/${BRAND.whatsappRawNumber}?s=t&text=${encodeURIComponent(message)}`;
}

export interface NavLinkItem {
  label: string;
  fullLabel: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', fullLabel: 'Home', href: '#home' },
  { label: 'About Us', fullLabel: 'About Us', href: '#about' },
  { label: 'Services', fullLabel: 'Our Services', href: '#services' },
  { label: 'Portfolio', fullLabel: 'Our Portfolio', href: '#portfolio' },
  { label: 'Industries', fullLabel: 'Industries We Serve', href: '#industries' },
  { label: 'Why Us', fullLabel: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Testimonials', fullLabel: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', fullLabel: 'Contact Us', href: '#contact' },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  details: string;
  deliverables: string[];
  iconName:
    | 'Globe'
    | 'Layout'
    | 'Palette'
    | 'Sparkles'
    | 'Megaphone'
    | 'Briefcase';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-design',
    index: '01',
    title: 'Website Design & Development',
    shortDescription:
      'Professional, responsive and visually attractive websites designed to represent your business and build customer trust.',
    details:
      'Every website is structured around your brand identity, clear customer navigation, and responsive viewing across desktop, tablet, and smartphone screens.',
    deliverables: [
      'Custom multi-section layout aligned with your brand',
      'Mobile-friendly and tablet-responsive engineering',
      'Contact forms and WhatsApp enquiry integration',
      'SEO-friendly titles, structure, and social tags',
    ],
    iconName: 'Globe',
  },
  {
    id: 'landing-page',
    index: '02',
    title: 'Landing Page Creation',
    shortDescription:
      'Beautiful, strategically designed landing pages that present your services, promote your products and encourage customer enquiries.',
    details:
      'Focused single-page websites created to highlight a business offer, showcase key services, answer buyer questions, and guide visitors directly to enquire.',
    deliverables: [
      'Clear headline hierarchy and service showcase',
      'Prominent call-to-action buttons and WhatsApp links',
      'Enquiry capture section with validation',
      'Clean visual flow designed for mobile visitors',
    ],
    iconName: 'Layout',
  },
  {
    id: 'graphic-design',
    index: '03',
    title: 'Graphic Designing',
    shortDescription:
      'Creative social media posts, promotional banners, advertisements, brochures, posters and digital graphics.',
    details:
      'Cohesive visual graphics tailored for your business announcements, social media feeds, seasonal offers, and digital promotions.',
    deliverables: [
      'Social media posts and carousel creatives',
      'Promotional banners and event posters',
      'Digital brochures and business flyers',
      'Consistent brand colour and font application',
    ],
    iconName: 'Palette',
  },
  {
    id: 'branding-solutions',
    index: '04',
    title: 'Branding & Creative Solutions',
    shortDescription:
      'Professional visual identity and creative branding materials to make your business recognisable and memorable.',
    details:
      'Thoughtful visual systems that help your business look polished, credible, and consistent across your website, social profiles, and promotional media.',
    deliverables: [
      'Colour palette and typography direction',
      'Social media profile branding assets',
      'Promotional launch and presentation creatives',
      'Unified visual tone for customer touchpoints',
    ],
    iconName: 'Sparkles',
  },
  {
    id: 'digital-ad-creatives',
    index: '05',
    title: 'Digital Advertising Creatives',
    shortDescription:
      'Attractive promotional designs and advertising creatives to support your business marketing activities.',
    details:
      'Clean, attention-worthy ad creatives crafted to clearly communicate your services, showcase completed work, and support online campaigns.',
    deliverables: [
      'Campaign banners and promotional post formats',
      'Project showcase graphics for social sharing',
      'Clear message hierarchy and call-to-action design',
      'Adaptable layouts for feed and story placements',
    ],
    iconName: 'Megaphone',
  },
  {
    id: 'portfolio-websites',
    index: '06',
    title: 'Business Portfolio Websites',
    shortDescription:
      'Professional portfolio websites for individuals, professionals, freelancers and service-based businesses.',
    details:
      'Dedicated digital portfolios that organise your completed projects, client reviews, service offerings, and direct contact details in one elegant place.',
    deliverables: [
      'Visual project showcase and category structure',
      'Founder or personal introduction section',
      'Client testimonials and reviews layout',
      'Direct enquiry form and social media links',
    ],
    iconName: 'Briefcase',
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  thumbnail: string;
  galleryImages: string[];
  liveUrl: string;
  completionDate?: string;
  highlights: string[];
  accentColor: string;
  mockupTagline: string;
  mockupSubline: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'makeup-by-piyuuu',
    index: '01',
    name: 'Makeup By Piyuuu',
    category: 'Makeup Artist Website',
    description:
      'A beautiful professional website designed for a makeup artist to showcase beauty services, bridal makeup, portfolio images and customer reviews.',
    thumbnail:
      '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.09.00_PM__1__3d7d6e6f.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.09.00_PM__1__3d7d6e6f.jpeg',
    ],
    liveUrl: 'https://makeup-by-piyuuu.ai.studio',
    highlights: [
      'Bridal & Party Makeup Showcase',
      'Service Areas: Mumbai, Thane, Kalyan, Dombivli, Pune & Nasik',
      'Portfolio Gallery, Testimonials & Booking Enquiry',
    ],
    accentColor: '#E5989B',
    mockupTagline: 'Professional Makeup Artist',
    mockupSubline: 'Bridal, Party & Occasion Beauty Portfolio',
  },
  {
    id: 'kapil-enterprises',
    index: '02',
    name: 'Kapil Enterprises – Interior Solutions',
    category: 'Interior Design Business Website',
    description:
      'A professional business website created to showcase interior design services, residential and commercial projects and business offerings.',
    thumbnail:
      '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.08.59_PM__2__be04c646.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.08.59_PM__2__be04c646.jpeg',
    ],
    liveUrl:
      'https://kapil-enterprises-interior-solutions-374209016838.asia-south1.run.app/',
    highlights: [
      'Residential & Commercial Interiors',
      'Modular Kitchens & Space Planning',
      'Project Gallery & Consultation Enquiry Form',
    ],
    accentColor: '#D6AD55',
    mockupTagline: 'Transforming Spaces Into Beautiful Homes',
    mockupSubline: 'End-to-End Interior Solutions for Homes & Offices',
  },
  {
    id: 'flavorful-fusion',
    index: '03',
    name: 'Flavorful Fusion – Pure Veg Restaurant',
    category: 'Restaurant Website',
    description:
      "A visually attractive restaurant website created to present the restaurant's identity, food offerings, menu and online customer engagement.",
    thumbnail:
      '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.09.00_PM_695e5b66.jpeg',
    galleryImages: [
      '/assets/aistudio/WhatsApp_Image_2026-12-30_at_4.09.00_PM_695e5b66.jpeg',
    ],
    liveUrl: 'https://flavorful-fusion-pure-veg-restaurant.ai.studio',
    highlights: [
      'Pure Veg Restaurant Showcase in Thane',
      'Menu, Gallery & Restaurant Story',
      'Easy Table Booking & Customer Enquiry',
    ],
    accentColor: '#8AB17D',
    mockupTagline: 'Pure Veg Restaurant · Thane',
    mockupSubline: 'A Perfect Place for Delicious Vegetarian Food',
  },
];

export interface TestimonialItem {
  id: string;
  clientName: string;
  business?: string;
  projectCategory: string;
  review: string;
  ratingConfirmed: boolean;
  ratingNote: string;
}

// IMPORTANT: Verbatim supplied client testimonials — do not alter wording.
// Gold stars are shown only when ratingConfirmed is true.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-priyanka',
    clientName: 'Priyanka Kamble',
    business: 'Makeup By Piyuuu',
    projectCategory: 'Website Design & Development',
    review:
      'I am extremely happy with the website created for Makeup By Piyuuu. The design is elegant, attractive and perfectly represents my makeup services. Rasika understood my requirements and created a beautiful website that showcases my work professionally. Thank you, NEXORA Digital Agency, for your creativity and dedication!',
    ratingConfirmed: false,
    ratingNote: 'Five-star rating subject to client confirmation',
  },
  {
    id: 'testimonial-kapil',
    clientName: 'Kapil Enterprises',
    projectCategory: 'Business Website Development',
    review:
      'We are very pleased with our new website designed by NEXORA Digital Agency. The website looks modern, professional and beautifully showcases our interior design services and projects. Rasika was creative, supportive and understood our business requirements very well. Highly appreciate her efforts and dedication!',
    ratingConfirmed: false,
    ratingNote: 'Five-star rating subject to client confirmation',
  },
  {
    id: 'testimonial-flavorful',
    clientName: 'Flavorful Fusion',
    projectCategory: 'Restaurant Website Development',
    review:
      "We loved the website created for Flavorful Fusion! The design is visually appealing, user-friendly and beautifully presents our restaurant's identity. The overall website looks professional and makes our online presence more attractive. Thank you, Rasika and NEXORA Digital Agency, for delivering such wonderful creative work!",
    ratingConfirmed: false,
    ratingNote: 'Five-star rating subject to client confirmation',
  },
];

export interface IndustryItem {
  name: string;
  iconName:
    | 'Sparkles'
    | 'Heart'
    | 'Home'
    | 'Utensils'
    | 'GraduationCap'
    | 'BookOpen'
    | 'Building2'
    | 'Compass'
    | 'Rocket'
    | 'Store'
    | 'UserCheck'
    | 'Award';
}

export const INDUSTRIES: IndustryItem[] = [
  { name: 'Makeup Artists', iconName: 'Sparkles' },
  { name: 'Beauty Salons', iconName: 'Heart' },
  { name: 'Interior Designers', iconName: 'Home' },
  { name: 'Restaurants and Cafes', iconName: 'Utensils' },
  { name: 'Coaching Academies', iconName: 'GraduationCap' },
  { name: 'Educational Institutes', iconName: 'BookOpen' },
  { name: 'Real Estate Businesses', iconName: 'Building2' },
  { name: 'Consultants', iconName: 'Compass' },
  { name: 'Startups', iconName: 'Rocket' },
  { name: 'Small Businesses', iconName: 'Store' },
  { name: 'Freelancers', iconName: 'UserCheck' },
  { name: 'Professional Service Providers', iconName: 'Award' },
];

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_FEATURES: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Creative and Unique Designs',
    description:
      'Every visual layout is thoughtfully shaped around your business personality rather than generic templates.',
  },
  {
    index: '02',
    title: 'Mobile-Friendly Websites',
    description:
      'Built to look crisp, readable and effortless to navigate on smartphones, tablets and desktop screens.',
  },
  {
    index: '03',
    title: 'Business-Focused Solutions',
    description:
      'Clear structure that presents your services, builds credibility and guides visitors to enquire.',
  },
  {
    index: '04',
    title: 'Personalised Attention',
    description:
      'Direct communication and hands-on creative care from initial discussion through launch.',
  },
  {
    index: '05',
    title: 'Professional Presentation',
    description:
      'Clean typography, balanced spacing and refined colour palettes that reflect quality.',
  },
  {
    index: '06',
    title: 'Quality and Customer Satisfaction',
    description:
      'Committed to careful testing, agreed revisions and delivering work you are proud to share.',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const WORKING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: "Understand the client's business and requirements.",
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Plan the structure, content and creative direction.',
  },
  {
    step: '03',
    title: 'Design',
    description: 'Create an attractive and professional website design.',
  },
  {
    step: '04',
    title: 'Develop',
    description: 'Develop the website with responsive functionality.',
  },
  {
    step: '05',
    title: 'Review',
    description: 'Test the website and incorporate agreed revisions.',
  },
  {
    step: '06',
    title: 'Launch',
    description:
      'Deliver the completed website and provide agreed post-launch support.',
  },
];

export interface PackageItem {
  id: string;
  label: string;
  name: string;
  subtitle: string;
  featured?: boolean;
  includes: string[];
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'starter',
    label: 'Package 01',
    name: 'Starter',
    subtitle: 'Landing Page Creation',
    includes: [
      'Single-page responsive website design',
      'Clear service and business showcase',
      'Direct WhatsApp & enquiry call-to-action',
      'Mobile-first presentation',
    ],
  },
  {
    id: 'professional',
    label: 'Package 02',
    name: 'Professional',
    subtitle: 'Business Website Development',
    featured: true,
    includes: [
      'Complete multi-section business website',
      'Portfolio, services, testimonials & FAQ',
      'Validated contact form & WhatsApp button',
      'SEO titles, metadata & social share cards',
    ],
  },
  {
    id: 'premium',
    label: 'Package 03',
    name: 'Premium',
    subtitle: 'Custom Website & Creative Solutions',
    includes: [
      'Tailored custom website & visual direction',
      'Graphic design & branding creatives',
      'Digital advertising promotional assets',
      'Personalised guidance & agreed post-launch support',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What services does NEXORA Digital Agency provide?',
    answer:
      'NEXORA Digital Agency specialises in Website Design & Development, Landing Page Creation, Graphic Designing, Branding & Creative Solutions, Digital Advertising Creatives and Business Portfolio Websites.',
  },
  {
    question: 'Do you create websites for different industries?',
    answer:
      'Yes. We design websites for makeup artists, beauty salons, interior designers, restaurants and cafes, coaching academies, educational institutes, real estate businesses, consultants, startups, small businesses, freelancers and professional service providers.',
  },
  {
    question: 'Can you create a landing page for my business?',
    answer:
      'Yes. We design focused, attractive landing pages tailored to present your services, showcase offers and encourage genuine customer enquiries through forms and WhatsApp.',
  },
  {
    question: 'Will my website work on mobile phones?',
    answer:
      'Yes. Every website we develop is responsive and carefully designed to display cleanly on smartphones, tablets and desktop computers.',
  },
  {
    question: 'Can I update my website content in the future?',
    answer:
      'Yes. Our websites are built with clean, organised structures so projects, testimonials, packages, images and business details can be easily updated as your business grows.',
  },
  {
    question: 'How can I discuss my website requirements?',
    answer:
      'You can submit your project details through the Contact & Enquiry Form on this website or start a direct conversation with us on WhatsApp at +91 7039120953.',
  },
  {
    question: 'How can I get a quotation?',
    answer:
      'Every project is unique. Share your business type, preferred service and project goals through our enquiry form or WhatsApp, and we will prepare a personalised quotation tailored to your requirements.',
  },
];

export const SERVICE_OPTIONS = [
  'Website Design & Development',
  'Landing Page Creation',
  'Graphic Designing',
  'Branding',
  'Other',
];

export const BUDGET_OPTIONS = [
  'Prefer to discuss on call / WhatsApp',
  'Starter (Landing Page)',
  'Professional (Business Website)',
  'Premium (Custom Website & Branding)',
];
