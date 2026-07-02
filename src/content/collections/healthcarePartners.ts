export type HealthcarePartnerRecord = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  statusKey: string;
  visual: 'stethoscope' | 'building' | 'users' | 'shield';
  color: string;
  status: 'planned';
};

export const healthcarePartners: HealthcarePartnerRecord[] = [
  { id: 'ob-gyn-midwives', titleKey: 'content.labels.obGynMidwives', descriptionKey: 'content.pregnancy.and.birth.specialists.reaching.e.424415e9d7', statusKey: 'phase3.status.planned', visual: 'stethoscope', color: 'bg-primary/10 text-primary', status: 'planned' },
  { id: 'pediatricians', titleKey: 'content.pediatricians.34608c4b1e', descriptionKey: 'content.child.health.specialists.connected.to.fami.5d69a99557', statusKey: 'phase3.status.planned', visual: 'building', color: 'bg-accent/15 text-accent-dark', status: 'planned' },
  { id: 'clinics-hospitals', titleKey: 'content.clinics.hospitals.10ab8d3373', descriptionKey: 'content.full.healthcare.facilities.offering.compre.b1735c961b', statusKey: 'phase3.status.planned', visual: 'users', color: 'bg-leia/10 text-leia', status: 'planned' },
  { id: 'mental-health', titleKey: 'content.mental.health.providers.5fea777efc', descriptionKey: 'content.postpartum.depression.specialists.family.t.a474896277', statusKey: 'phase3.status.planned', visual: 'shield', color: 'bg-gold/15 text-gold-dark', status: 'planned' },
];
