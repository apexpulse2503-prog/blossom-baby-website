export type CommunityStoryRecord = {
  id: string;
  textKey: string;
  nameKey: string;
  locationKey: string;
  contextKey: string;
  rating: number;
  status: 'principle';
};

export const communityStories: CommunityStoryRecord[] = [
  { id: 'safe-support', textKey: 'phase3.community.principleSafety', nameKey: 'content.olena.m.3988c34f59', locationKey: 'content.kyiv.ukraine.f0e58b7019', contextKey: 'content.baby.6.weeks.old.498ec6a957', rating: 0, status: 'principle' },
  { id: 'local-connection', textKey: 'phase3.community.principleLocal', nameKey: 'content.karolina.w.c7af7c8bdd', locationKey: 'content.warsaw.poland.aa19a98c4e', contextKey: 'content.baby.8.months.old.509749bfbb', rating: 0, status: 'principle' },
  { id: 'healthy-boundaries', textKey: 'phase3.community.principleBoundaries', nameKey: 'content.thomas.k.1db08ab9d1', locationKey: 'content.berlin.germany.45087614a9', contextKey: 'content.dad.of.twins.b5e286213a', rating: 0, status: 'principle' },
];
