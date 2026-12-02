export type ServiceSlug =
  | 'dryer-vent'
  | 'air-duct-hvac'
  | 'chimney'
  | 'hvac-dryer-bundle';

export type InstallationSlug =
  | 'air-duct-installation'
  | 'dryer-vent-installation'
  | 'chimney-installation';

export type BookingRequestType = 'cleaning_or_inspection' | 'installation_estimate';

export interface ServiceItem {
  id: ServiceSlug;
  title: string;
  serviceOption: string;
  promoPrice: string;
  originalPrice?: string;
  discountLabel?: string;
  isSpecialBundle?: boolean;
  shortDescription: string;
  image: string;
  imageAlt: string;
  overview: string;
  scopePoints: string[];
  typicalVisit: string;
}

export interface InstallationServiceItem {
  id: InstallationSlug;
  title: string;
  defaultServiceOption: string;
  shortDescription: string;
  pricingLabel: 'On-Site Estimate';
  fixedPrice: null;
  image: string;
  imageAlt: string;
}

export interface ProcessTrack {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  steps: string[];
}

export const OFFICIAL_LOGO_SRC = '/assets/aistudio/IMG_6823_e7ecc80d.jpeg';
export const HERO_IMAGE_SRC = '/src/assets/images/hero_dark_hvac_tech_1794855122941.jpg';
export const MOBILE_HERO_IMAGE_SRC = '/src/assets/images/mobile_hero_bluesky_tech_1796144544097.jpg';
export const HERO_FLAG_BG_SRC = '/src/assets/images/hero_flag_wave_bg_1796144543366.jpg';
export const USA_BANNER_IMAGE_SRC = '/src/assets/images/usa_skyline_banner_1794853347970.jpg';

export const FREE_INSPECTION_OPTION =
  'Free Visual Inspection (HVAC, Dryer Vent & Chimney)';

export const SERVICE_FORM_OPTIONS = [
  'Dryer Vent Cleaning',
  'HVAC / Air Duct Cleaning',
  'Chimney Cleaning',
  'HVAC + Dryer Vent Bundle',
  FREE_INSPECTION_OPTION,
];

export const INSTALLATION_FORM_OPTIONS = [
  'Air Duct Installation',
  'Air Duct Replacement',
  'Dryer Vent Installation',
  'Dryer Vent Replacement',
  'Chimney Installation',
  'Chimney Replacement',
  'Other Installation Request',
] as const;

export const ALL_SERVICE_FORM_OPTIONS = [
  ...SERVICE_FORM_OPTIONS,
  ...INSTALLATION_FORM_OPTIONS,
];

const INSTALLATION_OPTION_SET = new Set<string>(INSTALLATION_FORM_OPTIONS);

export function isInstallationServiceOption(serviceOption: string): boolean {
  return INSTALLATION_OPTION_SET.has(serviceOption.trim());
}

export const INSTALLATION_ESTIMATE_LABEL =
  'On-Site Estimate — Pricing will be provided following an on-site inspection.';

export function getBookingServicePriceLabel(serviceOption: string): string {
  const trimmed = serviceOption.trim();
  if (!trimmed) return '';

  const matchedCleaning = SERVICES.find(
    (item) => item.serviceOption === trimmed
  );
  if (matchedCleaning) {
    return matchedCleaning.promoPrice;
  }

  if (trimmed === FREE_INSPECTION_OPTION) {
    return 'FREE';
  }

  if (isInstallationServiceOption(trimmed)) {
    return INSTALLATION_ESTIMATE_LABEL;
  }

  return '';
}

export const INSTALLATION_SERVICES: InstallationServiceItem[] = [
  {
    id: 'air-duct-installation',
    title: 'Air Duct Installation & Replacement',
    defaultServiceOption: 'Air Duct Installation',
    shortDescription:
      'New ductwork runs, damaged duct section replacements, and airflow layout upgrades tailored to your property.',
    pricingLabel: 'On-Site Estimate',
    fixedPrice: null,
    image: '/src/assets/images/install_air_duct_1796148687961.jpg',
    imageAlt:
      'Newly installed galvanized sheet-metal plenum and insulated residential HVAC air ductwork',
  },
  {
    id: 'dryer-vent-installation',
    title: 'Dryer Vent Installation & Replacement',
    defaultServiceOption: 'Dryer Vent Installation',
    shortDescription:
      'Rigid dryer exhaust duct routing, transition upgrades, and exterior vent cap replacements built for reliable airflow.',
    pricingLabel: 'On-Site Estimate',
    fixedPrice: null,
    image: '/src/assets/images/install_dryer_vent_1796148687764.jpg',
    imageAlt:
      'Clean rigid aluminum residential dryer vent exhaust duct and sealed wall connection',
  },
  {
    id: 'chimney-installation',
    title: 'Chimney Installation & Replacement',
    defaultServiceOption: 'Chimney Installation',
    shortDescription:
      'Chimney flue liner installations, chimney cap replacements, and venting upgrades matched to your chimney structure.',
    pricingLabel: 'On-Site Estimate',
    fixedPrice: null,
    image: '/src/assets/images/install_chimney_1796148688444.jpg',
    imageAlt:
      'Residential brick chimney equipped with a newly installed stainless-steel cap and flue liner',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'dryer-vent',
    title: 'Dryer Vent Cleaning',
    serviceOption: 'Dryer Vent Cleaning',
    originalPrice: '$199',
    promoPrice: '$119',
    discountLabel: '40% OFF',
    shortDescription:
      'Clear packed lint buildup from the transition line through the exterior exhaust hood for safer, smoother dryer operation.',
    image: '/src/assets/images/service_dryer_vent_1794853347169.jpg',
    imageAlt: 'Clean silver metallic flexible dryer vent exhaust duct in a laundry room',
    overview:
      'Focused residential lint removal from the dryer connection through the full exhaust line to the exterior termination cap.',
    scopePoints: [
      'Initial assessment of laundry transition hose and exhaust outlet',
      'Equipment setup and full-line lint brushing and extraction',
      'Exterior hood and damper flapper clearance check',
      'Final airflow verification upon completion',
    ],
    typicalVisit: 'Approx. 45–90 minutes',
  },
  {
    id: 'air-duct-hvac',
    title: 'HVAC / Air Duct Cleaning',
    serviceOption: 'HVAC / Air Duct Cleaning',
    originalPrice: '$299',
    promoPrice: '$179',
    discountLabel: '40% OFF',
    shortDescription:
      'Remove accumulated dust and airborne household debris from residential supply and return air ductwork.',
    image: '/src/assets/images/service_air_duct_1794853346265.jpg',
    imageAlt: 'Clean white residential ceiling air duct supply vent register',
    overview:
      'Thorough supply and return ductwork cleaning designed to clear dust, dander, and debris from household air pathways.',
    scopePoints: [
      'Initial inspection of supply and return registers throughout the home',
      'Workspace preparation and register boot protection',
      'Duct line brushing and vacuum extraction along accessible runs',
      'Final inspection of registers and airflow',
    ],
    typicalVisit: 'Approx. 2–3 hours depending on home size',
  },
  {
    id: 'chimney',
    title: 'Chimney Cleaning',
    serviceOption: 'Chimney Cleaning',
    originalPrice: '$299',
    promoPrice: '$179',
    discountLabel: '40% OFF',
    shortDescription:
      'Professional chimney flue sweeping and soot removal to keep your residential fireplace clean and ready for use.',
    image: '/src/assets/images/service_chimney_cleaning_1794855122675.jpg',
    imageAlt: 'Modern slate fireplace hearth with professional rotary chimney cleaning brush',
    overview:
      'Careful residential chimney flue sweeping and visual inspection to clear soot and ash residue while protecting your hearth area.',
    scopePoints: [
      'Visual chimney flue and damper inspection before sweeping',
      'Protective floor and hearth containment area preparation',
      'Rotary chimney brushing and soot vacuum removal',
      'Final inspection and hearth cleanup',
    ],
    typicalVisit: 'Approx. 1–2 hours',
  },
  {
    id: 'hvac-dryer-bundle',
    title: 'HVAC + Dryer Vent Bundle',
    serviceOption: 'HVAC + Dryer Vent Bundle',
    promoPrice: '$249',
    discountLabel: 'Special Price',
    isSpecialBundle: true,
    shortDescription:
      'Combine full HVAC / Air Duct Cleaning and Dryer Vent Cleaning in one coordinated residential appointment.',
    image: '/src/assets/images/service_hvac_bundle_1794855123604.jpg',
    imageAlt: 'Modern residential HVAC ductwork and metallic dryer vent line in a utility room',
    overview:
      'Combined residential service pairing HVAC / Air Duct Cleaning with Dryer Vent Cleaning in a single coordinated visit at our $249 special price.',
    scopePoints: [
      'Complete HVAC / Air Duct supply and return cleaning',
      'Full Dryer Vent exhaust line lint removal',
      'Register covers and exterior dryer termination check',
      'Single-appointment scheduling convenience',
    ],
    typicalVisit: 'Approx. 2.5–3.5 hours combined visit',
  },
];

export const CLEANING_PROCESSES: ProcessTrack[] = [
  {
    id: 'process-hvac',
    title: 'HVAC / Air Duct Cleaning',
    subtitle: 'Structured four-stage residential ductwork care',
    image: '/src/assets/images/service_air_duct_1794853346265.jpg',
    imageAlt: 'Clean residential HVAC air duct ceiling vent',
    steps: [
      'Initial Inspection',
      'Preparation',
      'Duct Cleaning',
      'Final Inspection',
    ],
  },
  {
    id: 'process-dryer',
    title: 'Dryer Vent Cleaning',
    subtitle: 'Focused exhaust line clearing from laundry room to exterior cap',
    image: '/src/assets/images/service_dryer_vent_1794853347169.jpg',
    imageAlt: 'Residential metallic dryer vent exhaust pipe',
    steps: [
      'Initial Assessment',
      'Equipment Setup',
      'Vent Cleaning',
      'Final Check',
    ],
  },
  {
    id: 'process-chimney',
    title: 'Chimney Cleaning',
    subtitle: 'Clean hearth protection and thorough flue sweeping',
    image: '/src/assets/images/service_chimney_cleaning_1794855122675.jpg',
    imageAlt: 'Residential chimney flue and fireplace hearth cleaning',
    steps: [
      'Chimney Inspection',
      'Area Preparation',
      'Chimney Cleaning',
      'Final Inspection and Cleanup',
    ],
  },
];
