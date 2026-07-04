export type AdvertiserCaseRecord = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  badgeKey: string | null;
  visual: 'target' | 'users' | 'chart' | 'trending';
  color: string;
  background: string;
  status: 'planned';
};

export const advertiserCases: AdvertiserCaseRecord[] = [
  { id: 'educational-placement', titleKey: 'phase11.advertisers.inventory.education.title', descriptionKey: 'phase11.advertisers.inventory.education.description', badgeKey: 'phase3.status.planned', visual: 'target', color: 'text-primary', background: 'bg-primary/10', status: 'planned' },
  { id: 'native-card', titleKey: 'phase11.advertisers.inventory.native.title', descriptionKey: 'phase11.advertisers.inventory.native.description', badgeKey: 'phase3.status.planned', visual: 'users', color: 'text-leia', background: 'bg-leia/10', status: 'planned' },
  { id: 'newsletter', titleKey: 'phase11.advertisers.inventory.newsletter.title', descriptionKey: 'phase11.advertisers.inventory.newsletter.description', badgeKey: 'phase3.status.planned', visual: 'chart', color: 'text-accent-dark', background: 'bg-accent/15', status: 'planned' },
  { id: 'launch-package', titleKey: 'phase11.advertisers.inventory.launch.title', descriptionKey: 'phase11.advertisers.inventory.launch.description', badgeKey: 'phase3.status.planned', visual: 'trending', color: 'text-gold-dark', background: 'bg-gold/15', status: 'planned' },
  { id: 'category-partnership', titleKey: 'phase11.advertisers.inventory.category.title', descriptionKey: 'phase11.advertisers.inventory.category.description', badgeKey: 'phase3.status.planned', visual: 'target', color: 'text-primary', background: 'bg-primary/10', status: 'planned' },
];
