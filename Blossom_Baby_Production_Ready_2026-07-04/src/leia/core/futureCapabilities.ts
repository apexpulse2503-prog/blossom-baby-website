export const futureLeiaCapabilities = [
  'image-understanding',
  'document-analysis',
  'video-analysis',
  'real-time-voice',
  'ai-agents',
  'predictive-family-insights',
  'healthcare-intelligence',
  'multi-agent-systems',
] as const;

export type FutureLeiaCapability = (typeof futureLeiaCapabilities)[number];

export type AgentDefinition = {
  id: string;
  purpose: string;
  capabilities: FutureLeiaCapability[];
  tools: string[];
  maximumSteps: number;
  requiresHumanApproval: boolean;
  allowedDataScopes: string[];
};

export const multiAgentPolicy = {
  centralSafetySupervisor: true,
  leastPrivilegeTools: true,
  maximumDelegationDepth: 2,
  immutableExecutionTrace: true,
  humanApprovalForExternalActions: true,
  humanApprovalForHealthcareActions: true,
} as const;
