export type PartnershipKind = 'advertiser' | 'healthcare' | 'investor';

export type PartnershipRequest = {
  id: string;
  leadId: string;
  kind: PartnershipKind;
  requestType: string;
  status: 'received' | 'verified' | 'qualified' | 'meeting-requested' | 'in-review' | 'approved' | 'rejected' | 'contracting';
  qualificationScore: number;
  assignedTo?: string;
  requestedAt: string;
  updatedAt: string;
  metadata: Record<string, unknown>;
};

export type MeetingRequest = {
  id: string;
  partnershipRequestId: string;
  preferredTimes: string[];
  timezone: string;
  status: 'requested' | 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  scheduledAt?: string;
};

export interface PartnershipPlatform {
  register(request: PartnershipRequest): Promise<void>;
  qualify(requestId: string): Promise<PartnershipRequest>;
  requestMeeting(meeting: MeetingRequest): Promise<void>;
  updateStatus(requestId: string, status: PartnershipRequest['status']): Promise<void>;
}
