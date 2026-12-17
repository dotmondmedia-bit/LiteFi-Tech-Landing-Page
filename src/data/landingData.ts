export type ModalDestination =
  | 'quote'
  | 'sign-in'
  | 'tracking'
  | 'inspection'
  | 'workshops'
  | 'privacy'
  | 'terms'
  | 'disclosures';

export interface ModalCopy {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  showDemoQuoteForm?: boolean;
}

export const MODAL_DESTINATIONS: Record<ModalDestination, ModalCopy> = {
  quote: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Insurance quote',
    description:
      'This destination is not connected in the preview. No request is sent and no information is collected.',
    ctaLabel: 'Back to LiteFi',
    showDemoQuoteForm: true,
  },
  'sign-in': {
    eyebrow: 'PREVIEW ONLY',
    title: 'Customer sign in',
    description:
      'Account authentication is not connected in this preview. No credentials are requested or stored.',
    ctaLabel: 'Back to LiteFi',
  },
  tracking: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Vehicle tracking',
    description:
      'Live tracking requires compatible GPS hardware or telematics integration and an active service. This preview destination is not connected.',
    ctaLabel: 'Back to LiteFi',
  },
  inspection: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Inspection booking',
    description:
      'Inspection scheduling is not connected in this preview. No appointment is booked and no personal data is transmitted.',
    ctaLabel: 'Back to LiteFi',
  },
  workshops: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Workshop discovery',
    description:
      'Workshop search and appointment requests are not connected to live provider directories in this preview.',
    ctaLabel: 'Back to LiteFi',
  },
  privacy: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Privacy Policy',
    description:
      'Configure your published Privacy Policy document or route before connecting this website to production.',
    ctaLabel: 'Back to LiteFi',
  },
  terms: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Terms and Conditions',
    description:
      'Configure your published Terms and Conditions document or route before connecting this website to production.',
    ctaLabel: 'Back to LiteFi',
  },
  disclosures: {
    eyebrow: 'PREVIEW ONLY',
    title: 'Insurance Disclosures',
    description:
      'Configure regulatory, intermediary, or licensed underwriter disclosures here once confirmed for your market.',
    ctaLabel: 'Back to LiteFi',
  },
};

export interface ServiceCardItem {
  id: string;
  index: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetSectionId: string;
  iconSrc: string;
  variant: 'mint' | 'soft';
}

export const SERVICES_OVERVIEW_ITEMS: ServiceCardItem[] = [
  {
    id: 'service-insurance',
    index: '01',
    title: 'Car Insurance',
    description:
      'Explore vehicle cover options and take the next step towards protecting your car.',
    ctaLabel: 'Explore insurance',
    targetSectionId: 'insurance',
    iconSrc: '/assets/icon-service-shield.svg',
    variant: 'mint',
  },
  {
    id: 'service-tracking',
    index: '02',
    title: 'Vehicle Tracking',
    description:
      'Stay connected to your vehicle with tracking and monitoring tools.',
    ctaLabel: 'Explore tracking',
    targetSectionId: 'tracking',
    iconSrc: '/assets/icon-service-pin.svg',
    variant: 'soft',
  },
  {
    id: 'service-inspection',
    index: '03',
    title: 'Vehicle Inspection',
    description:
      'Arrange an inspection to learn more about your vehicle’s condition.',
    ctaLabel: 'Book an inspection',
    targetSectionId: 'inspection',
    iconSrc: '/assets/icon-service-clip.svg',
    variant: 'mint',
  },
  {
    id: 'service-workshops',
    index: '04',
    title: 'Workshop Booking',
    description:
      'Discover nearby workshops, explore repair services and arrange a booking.',
    ctaLabel: 'Find a workshop',
    targetSectionId: 'workshops',
    iconSrc: '/assets/icon-service-wrench.svg',
    variant: 'soft',
  },
];

export interface ValuePillarItem {
  number: string;
  title: string;
  description: string;
}

export const ABOUT_PILLARS: ValuePillarItem[] = [
  {
    number: '01',
    title: 'Convenience',
    description: 'Access essential vehicle services in one place.',
  },
  {
    number: '02',
    title: 'Connected experience',
    description: 'Keep vehicle information and services easier to manage.',
  },
  {
    number: '03',
    title: 'Better-informed decisions',
    description: 'Find relevant information when you need it.',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Get started',
    description: 'Create your LiteFi account.',
  },
  {
    number: '02',
    title: 'Add your vehicle',
    description: 'Enter the relevant vehicle information.',
  },
  {
    number: '03',
    title: 'Choose a service',
    description: 'Insure, track, book an inspection or find a workshop.',
  },
  {
    number: '04',
    title: 'Manage your vehicle',
    description: 'Access the services and information available to you.',
  },
];

export interface BenefitItem {
  title: string;
  description: string;
  iconSrc: string;
}

export const WHY_LITEFI_BENEFITS: BenefitItem[] = [
  {
    title: 'Convenience',
    description: 'Access essential vehicle services in one place.',
    iconSrc: '/assets/icon-benefit-stack.svg',
  },
  {
    title: 'Technology-led',
    description: 'Use digital tools to make vehicle management more accessible.',
    iconSrc: '/assets/icon-benefit-chip.svg',
  },
  {
    title: 'Accessible services',
    description: 'Discover inspection and repair options more easily.',
    iconSrc: '/assets/icon-benefit-pin.svg',
  },
  {
    title: 'Clear information',
    description: 'Make better-informed decisions about insurance and vehicle care.',
    iconSrc: '/assets/icon-benefit-doc.svg',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-litefi',
    question: 'What is LiteFi?',
    answer:
      'LiteFi is a technology-driven vehicle protection and services platform designed to make insurance and essential vehicle-care services easier to access.',
  },
  {
    id: 'how-insure',
    question: 'How can I insure my vehicle?',
    answer:
      'Select Get Insured, provide your vehicle details and explore available insurance options.',
  },
  {
    id: 'types-insurance',
    question: 'What types of vehicle insurance are available?',
    answer:
      'Available options depend on the products offered through LiteFi. Review policy details, benefits, exclusions and terms before choosing cover.',
  },
  {
    id: 'how-tracking',
    question: 'How does vehicle tracking work?',
    answer:
      'Tracking requires a compatible device or supported telematics service to be active and connected to your vehicle.',
  },
  {
    id: 'book-inspection',
    question: 'How do I book an inspection?',
    answer:
      'Choose Book an Inspection, enter the required vehicle and appointment details, and follow the booking instructions.',
  },
  {
    id: 'find-workshop',
    question: 'How can I find a nearby workshop?',
    answer:
      'Use workshop discovery to explore available repair providers by location and service type.',
  },
  {
    id: 'multiple-vehicles',
    question: 'Can I manage more than one vehicle?',
    answer:
      'Multi-vehicle support depends on the account features available. Contact LiteFi for confirmation if this information has not yet been finalised.',
  },
  {
    id: 'contact-litefi',
    question: 'How can I contact LiteFi?',
    answer:
      'Use the contact options on this website to reach the LiteFi support team.',
  },
];

export interface SampleWorkshop {
  id: string;
  name: string;
  services: string;
  category: 'Diagnostics & Brakes' | 'Tyres & Service';
  area: 'Sample area north' | 'Sample area central';
  markerPosition: { left: string; top: string };
}

export const SAMPLE_WORKSHOPS: SampleWorkshop[] = [
  {
    id: 'workshop-a',
    name: 'Sample Workshop A',
    services: 'Diagnostics · Brakes',
    category: 'Diagnostics & Brakes',
    area: 'Sample area north',
    markerPosition: { left: '31%', top: '31%' },
  },
  {
    id: 'workshop-b',
    name: 'Sample Workshop B',
    services: 'Tyres · Routine service',
    category: 'Tyres & Service',
    area: 'Sample area central',
    markerPosition: { left: '65%', top: '55%' },
  },
];
