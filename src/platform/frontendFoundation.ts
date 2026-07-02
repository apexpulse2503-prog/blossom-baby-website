export type FoundationFieldType = 'text' | 'email' | 'tel' | 'url' | 'select';

export type FoundationField = {
  id: string;
  label: string;
  type: FoundationFieldType;
  required: boolean;
  placeholder?: string;
  options?: string[];
};

export type RegistrationFlow = {
  id: 'family-registration' | 'advertiser-registration';
  title: string;
  description: string;
  providers: Array<'email' | 'google' | 'apple'>;
  fields: FoundationField[];
};

export const familyStages = [
  'Planning a family',
  'Pregnancy',
  'Newborn',
  'Baby',
  'Toddler',
  'Growing family',
] as const;

export const userRegistrationFlow: RegistrationFlow = {
  id: 'family-registration',
  title: 'Begin your family journey',
  description: 'A calm first step into the future Blossom Baby experience.',
  providers: ['email', 'google', 'apple'],
  fields: [
    { id: 'email', label: 'Email', type: 'email', required: true, placeholder: 'family@example.com' },
    { id: 'country', label: 'Country', type: 'select', required: true, options: [] },
    { id: 'language', label: 'Language', type: 'select', required: true, options: [] },
    { id: 'familyStage', label: 'Family stage', type: 'select', required: true, options: [...familyStages] },
  ],
};

export const advertiserRegistrationFlow: RegistrationFlow = {
  id: 'advertiser-registration',
  title: 'Introduce your brand',
  description: 'Prepare a responsible partnership profile for the future family ecosystem.',
  providers: ['email'],
  fields: [
    { id: 'company', label: 'Company', type: 'text', required: true },
    { id: 'website', label: 'Website', type: 'url', required: true, placeholder: 'https://' },
    { id: 'country', label: 'Country', type: 'select', required: true, options: [] },
    { id: 'contactPerson', label: 'Contact person', type: 'text', required: true },
    { id: 'position', label: 'Position', type: 'text', required: true },
    { id: 'email', label: 'Work email', type: 'email', required: true },
    { id: 'phone', label: 'Phone', type: 'tel', required: false },
    { id: 'businessCategory', label: 'Business category', type: 'select', required: true, options: [] },
    { id: 'companySize', label: 'Company size', type: 'select', required: true, options: ['1–10', '11–50', '51–250', '251–1,000', '1,000+'] },
    { id: 'marketingBudget', label: 'Marketing budget', type: 'select', required: false, options: ['To be discussed', 'Pilot budget prepared', 'Annual planning'] },
    { id: 'goal', label: 'Partnership goal', type: 'select', required: true, options: ['Brand awareness', 'Educational partnership', 'Product introduction', 'Long-term ecosystem partnership'] },
  ],
};

export type AdInventorySlotId = 'hero' | 'healthcare' | 'community' | 'knowledge' | 'footer' | 'mobile-sticky';

export type AdInventorySlot = {
  id: AdInventorySlotId;
  label: string;
  format: 'native' | 'sponsored-content' | 'banner';
  responsive: boolean;
  familySafeReviewRequired: true;
  status: 'placeholder';
};

export const adInventorySlots: AdInventorySlot[] = [
  { id: 'hero', label: 'Hero contextual placement', format: 'native', responsive: true, familySafeReviewRequired: true, status: 'placeholder' },
  { id: 'healthcare', label: 'Healthcare education placement', format: 'sponsored-content', responsive: true, familySafeReviewRequired: true, status: 'placeholder' },
  { id: 'community', label: 'Community value placement', format: 'native', responsive: true, familySafeReviewRequired: true, status: 'placeholder' },
  { id: 'knowledge', label: 'Knowledge sponsorship', format: 'sponsored-content', responsive: true, familySafeReviewRequired: true, status: 'placeholder' },
  { id: 'footer', label: 'Footer partner placement', format: 'banner', responsive: true, familySafeReviewRequired: true, status: 'placeholder' },
  { id: 'mobile-sticky', label: 'Mobile sticky placement', format: 'banner', responsive: true, familySafeReviewRequired: true, status: 'placeholder' },
];

export const internalCrmScreens = [
  'Overview',
  'Users',
  'Advertisers',
  'Analytics',
  'Leads',
  'Campaigns',
  'Email Center',
  'Settings',
] as const;

export const analyticsFoundationMetrics = [
  'registrations',
  'countries',
  'languages',
  'utm',
  'conversion',
  'ctr',
  'scroll-depth',
  'top-pages',
  'lead-funnel',
] as const;

export const internalCrmMockSnapshot = {
  label: 'Preview data only',
  updatedAt: null,
  metrics: analyticsFoundationMetrics.map((id) => ({ id, value: null, status: 'awaiting-production-data' as const })),
  recentLeads: [],
  campaigns: [],
};
