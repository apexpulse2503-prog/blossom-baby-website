export type CommunityInvitation = {
  id: string;
  inviterUserId: string;
  inviteeEmailHash: string;
  referralCode?: string;
  status: 'sent' | 'accepted' | 'expired' | 'revoked';
  sentAt: string;
  acceptedAt?: string;
};

export type SavedContent = {
  id: string;
  userId: string;
  contentType: 'article' | 'video' | 'podcast' | 'faq' | 'community';
  contentId: string;
  collection?: string;
  savedAt: string;
};

export type CommunityGrowthCapability =
  | 'invitations'
  | 'sharing'
  | 'saved-content'
  | 'bookmarks'
  | 'user-profiles'
  | 'discussions'
  | 'groups';
