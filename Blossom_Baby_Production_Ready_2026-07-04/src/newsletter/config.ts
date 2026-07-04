import { tr } from '../localization/runtime';

export type NewsletterId =
  | 'general'
  | 'leia-weekly'
  | 'pregnancy'
  | 'baby'
  | 'healthcare'
  | 'investor';

export const newsletters: {
  id: NewsletterId;
  label: string;
  audience: string;
}[] = [
  { id: 'general', label: tr('newsletter.general'), audience: 'families' },
  { id: 'leia-weekly', label: tr('newsletter.leiaWeekly'), audience: 'families' },
  { id: 'pregnancy', label: tr('newsletter.pregnancy'), audience: 'pregnancy' },
  { id: 'baby', label: tr('newsletter.baby'), audience: 'parents' },
  { id: 'healthcare', label: tr('newsletter.healthcare'), audience: 'providers' },
  { id: 'investor', label: tr('newsletter.investor'), audience: 'investors' },
];
