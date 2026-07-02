export const journeyStages = [
  'trying-to-conceive',
  'pregnancy',
  'birth',
  'newborn',
  'infant',
  'toddler',
  'early-childhood',
  'family-growth',
] as const;

export type JourneyStage = (typeof journeyStages)[number];

export type FamilyJourney = {
  id: string;
  familyProfileId: string;
  stage: JourneyStage;
  startedAt?: string;
  expectedTransitionAt?: string;
  completedAt?: string;
  milestones: Array<{ key: string; status: 'upcoming' | 'active' | 'completed' | 'skipped'; occurredAt?: string }>;
};

export interface JourneyEngine {
  get(familyProfileId: string): Promise<FamilyJourney>;
  transition(familyProfileId: string, stage: JourneyStage): Promise<FamilyJourney>;
  recommendNextSteps(journey: FamilyJourney, locale: string): Promise<string[]>;
}
