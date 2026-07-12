/* =========================================================
   Central content source for Ekenma Ebere & Co.
   Replace copy / names / images here to rebrand the site.
   ========================================================= */

import {
  Scale,
  Building2,
  Landmark,
  Handshake,
  Briefcase,
  Globe2,
  ShieldCheck,
  FileText,
  Gavel,
  Home,
  Users,
  Banknote,
} from 'lucide-react';

export const brand = {
  name: 'Ekenma Ebere & Co.',
  short: 'Ekenma',
  mark: 'E&C',
  logo: '/logo.svg',
  tagline: 'Barristers · Solicitors · Notaries Public',
  established: 1992,
  phone: '+234 8131699732',
  phoneHref: 'tel:+2348131699732',
  email: 'counsel@ekenma.com',
  emailHref: 'mailto:counsel@ekenma.com',
  address: {
    line1: 'Abuja Shopping Mall, Maputo Street',
    line2: 'Wuse Zone 3, Abuja 904101, Federal Capital Territory',
  },
  hours: 'Mon – Fri · 8:30am – 6:00pm',
  // Formspree: create a form at https://formspree.io and paste its ID here
  // (the bit after /f/ in your endpoint, e.g. "xayzwkdb").
  formspreeId: 'xjgdzkvp',
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Twitter / X', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
};

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Practice Areas', to: '/practice-areas' },
  { label: 'Our People', to: '/team' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export const stats = [
  { value: '30+', label: 'Years of practice' },
  { value: '1,200+', label: 'Matters resolved' },
  { value: '40', label: 'Lawyers & counsel' },
  { value: '9', label: 'Practice groups' },
];

export const practiceAreas = [
  {
    slug: 'litigation',
    icon: Gavel,
    title: 'Litigation & Advocacy',
    summary:
      'Robust representation before trial and appellate courts, tribunals and arbitral panels across complex commercial disputes.',
    points: [
      'Commercial & civil litigation',
      'Appellate advocacy',
      'Injunctions & enforcement',
    ],
  },
  {
    slug: 'corporate',
    icon: Building2,
    title: 'Corporate & Commercial',
    summary:
      'End-to-end counsel on company formation, governance, mergers, acquisitions and joint ventures for businesses of every scale.',
    points: [
      'Mergers & acquisitions',
      'Corporate governance',
      'Joint ventures',
    ],
  },
  {
    slug: 'energy',
    icon: Globe2,
    title: 'Energy & Natural Resources',
    summary:
      'Advisory and transactional support across oil, gas, power and renewables — from licensing to project finance.',
    points: [
      'Oil & gas transactions',
      'Power & renewables',
      'Regulatory compliance',
    ],
  },
  {
    slug: 'disputes',
    icon: Handshake,
    title: 'Arbitration & ADR',
    summary:
      'Strategic dispute resolution through institutional and ad-hoc arbitration, mediation and negotiated settlement.',
    points: [
      'Domestic & international arbitration',
      'Mediation',
      'Settlement strategy',
    ],
  },
  {
    slug: 'real-estate',
    icon: Home,
    title: 'Real Estate & Property',
    summary:
      'Comprehensive property practice covering acquisitions, development, leasing, title perfection and land disputes.',
    points: [
      'Acquisitions & disposals',
      'Title perfection',
      'Development & leasing',
    ],
  },
  {
    slug: 'banking',
    icon: Banknote,
    title: 'Banking & Finance',
    summary:
      'Advising lenders, borrowers and sponsors on lending, security, restructuring and financial-services regulation.',
    points: ['Secured lending', 'Debt restructuring', 'Financial regulation'],
  },
  {
    slug: 'taxation',
    icon: FileText,
    title: 'Taxation & Advisory',
    summary:
      'Practical tax planning, compliance and controversy support for corporates, executives and private clients.',
    points: ['Tax planning', 'Compliance & filings', 'Revenue disputes'],
  },
  {
    slug: 'public-law',
    icon: Landmark,
    title: 'Public & Regulatory Law',
    summary:
      'Guiding clients through administrative law, regulatory investigations, judicial review and government relations.',
    points: ['Judicial review', 'Regulatory investigations', 'Policy advisory'],
  },
  {
    slug: 'private-client',
    icon: ShieldCheck,
    title: 'Private Client & Estates',
    summary:
      'Confidential counsel on wills, trusts, succession planning and the administration of estates and family wealth.',
    points: ['Wills & trusts', 'Succession planning', 'Estate administration'],
  },
];

export const values = [
  {
    icon: Scale,
    title: 'Integrity above all',
    text: 'We hold an unwavering commitment to candour, confidentiality and the highest ethical standards in every engagement.',
  },
  {
    icon: Briefcase,
    title: 'Commercial judgement',
    text: "Our advice is grounded in our clients' realities — pragmatic, decisive and built to advance the business objective.",
  },
  {
    icon: Users,
    title: 'Partner-led service',
    text: 'Every matter is led by a senior practitioner who remains close to the work from first instruction to resolution.',
  },
  {
    icon: ShieldCheck,
    title: 'Relentless preparation',
    text: 'Cases are won on diligence. We out-prepare the room and leave nothing of consequence to chance.',
  },
];

export const team = [
  {
    name: 'Ekenma Ebere',
    role: 'Founding Partner',
    focus: 'Litigation & Arbitration',
    bio: 'With three decades at the bar, Ekenma Ebere has appeared in landmark commercial and constitutional matters before the apex courts.',
    initials: 'EE',
    photo: '/image.jpeg',
  },
  {
    name: 'Funmilayo Okonkwo',
    role: 'Managing Partner',
    focus: 'Corporate & Energy',
    bio: "Funmilayo leads the firm's corporate group, advising multinationals and sponsors on cross-border M&A and energy transactions.",
    initials: 'FO',
    photo: '/image.jpeg',
  },
  {
    name: 'Ibrahim Suleiman',
    role: 'Partner',
    focus: 'Banking & Finance',
    bio: 'Ibrahim structures lending and restructuring transactions for leading financial institutions across West Africa.',
    initials: 'IS',
    photo: '/image.jpeg',
  },
  {
    name: 'Ngozi Eze',
    role: 'Partner',
    focus: 'Dispute Resolution',
    bio: 'A formidable advocate, Ngozi has secured favourable awards in high-value institutional arbitrations.',
    initials: 'NE',
    photo: '/image.jpeg',
  },
  {
    name: 'Tunde Bakare',
    role: 'Senior Associate',
    focus: 'Real Estate',
    bio: 'Tunde advises developers and investors on acquisitions, title perfection and complex property disputes.',
    initials: 'TB',
    photo: '/image.jpeg',
  },
  {
    name: 'Amara Nwosu',
    role: 'Senior Associate',
    focus: 'Private Client',
    bio: 'Amara guides families and individuals through succession planning, trusts and estate administration.',
    initials: 'AN',
    photo: '/image.jpeg',
  },
];

// Animated hero banner — crossfading legal imagery.
// Order tells a story: justice → courthouse → scholarship → counsel → in session.
export const heroSlides = [
  {
    src: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80',
    alt: 'The scales of justice',
  },
  {
    src: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=1920&q=80',
    alt: 'Neoclassical courthouse columns',
  },
  {
    src: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1920&q=80',
    alt: 'A historic law library',
  },
  {
    src: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1920&q=80',
    alt: 'Counsel reviewing and signing documents',
  },
  {
    src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80',
    alt: 'Advisers in session',
  },
];

export const insights = [
  {
    slug: 'arbitration-reform',
    category: 'Dispute Resolution',
    date: 'May 2026',
    title: 'What the new Arbitration Act means for commercial parties',
    excerpt:
      'A practical look at the reforms reshaping enforcement, interim relief and the seat of arbitration — and what businesses should do now.',
    read: '6 min read',
  },
  {
    slug: 'esg-energy',
    category: 'Energy',
    date: 'April 2026',
    title: "ESG obligations in the energy transition: a counsel's checklist",
    excerpt:
      'As capital flows toward renewables, directors face a widening web of disclosure and diligence duties. We map the essentials.',
    read: '8 min read',
  },
  {
    slug: 'ma-due-diligence',
    category: 'Corporate',
    date: 'March 2026',
    title: 'Five diligence failures that derail mid-market acquisitions',
    excerpt:
      "Most deals don't collapse over price — they collapse over what diligence missed. Here are the recurring blind spots.",
    read: '5 min read',
  },
  {
    slug: 'data-protection',
    category: 'Regulatory',
    date: 'February 2026',
    title: 'Data protection enforcement is here. Is your business ready?',
    excerpt:
      'Regulators have shifted from guidance to penalties. A board-level briefing on exposure, governance and remediation.',
    read: '7 min read',
  },
  {
    slug: 'directors-duties',
    category: 'Corporate',
    date: 'January 2026',
    title: "Directors' duties in distress: navigating the zone of insolvency",
    excerpt:
      'When a company nears insolvency, the duties of its directors shift. We explain the decisions that protect — and expose — the board.',
    read: '6 min read',
  },
  {
    slug: 'land-title',
    category: 'Real Estate',
    date: 'December 2025',
    title:
      'Perfecting title: avoiding the pitfalls in Nigerian land transactions',
    excerpt:
      "Governor's consent, registration and search — the procedural steps that determine whether your interest is truly secure.",
    read: '9 min read',
  },
];

export const testimonials = [
  {
    quote:
      'Ekenma Ebere & Co. combined sharp commercial instinct with genuine courtroom mastery. They protected our position when it mattered most.',
    name: 'Group General Counsel',
    org: 'Pan-African energy group',
  },
  {
    quote:
      'Their diligence was extraordinary. The team anticipated every objection long before opposing counsel raised it.',
    name: 'Chief Financial Officer',
    org: 'Listed financial institution',
  },
  {
    quote:
      'Responsive, principled and relentlessly prepared. They are the first call whenever the stakes are high.',
    name: 'Managing Director',
    org: 'Real estate development firm',
  },
];

export const milestones = [
  {
    year: '1992',
    text: 'Founded as a litigation chambers in Abuja by Ekenma Ebere.',
  },
  {
    year: '2001',
    text: 'Established the corporate & commercial group to serve a growing client base.',
  },
  {
    year: '2010',
    text: 'Opened the energy & natural resources practice amid sector reform.',
  },
  {
    year: '2018',
    text: "Recognised among the region's leading dispute-resolution firms.",
  },
  {
    year: '2026',
    text: 'A full-service firm of 40 lawyers across nine practice groups.',
  },
];

export const accolades = [
  'Tier 1 — Dispute Resolution',
  'Leading Firm — Energy & Resources',
  'Band 2 — Corporate / M&A',
  'Recommended — Banking & Finance',
];
