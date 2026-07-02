export type ConversationRole = 'user' | 'leia' | 'system' | 'tool';
export type ConversationMode = 'text' | 'voice' | 'video';

export type Conversation = {
  id: string;
  userId?: string;
  anonymousId?: string;
  tenantId?: string;
  locale: string;
  country?: string;
  title?: string;
  mode: ConversationMode;
  status: 'active' | 'completed' | 'archived' | 'deleted';
  startedAt: string;
  lastMessageAt: string;
  metadata: Record<string, unknown>;
};

export type ConversationMessage = {
  id: string;
  conversationId: string;
  role: ConversationRole;
  encryptedContent?: string;
  redactedContent?: string;
  contentType: 'text' | 'audio' | 'video' | 'structured';
  locale: string;
  citations: Array<{ sourceId: string; title: string; url?: string }>;
  safety: {
    risk: 'none' | 'low' | 'medium' | 'high' | 'critical';
    categories: string[];
    action: 'allow' | 'safe-completion' | 'escalate' | 'block';
  };
  createdAt: string;
};

export type ConversationRequest = {
  conversationId?: string;
  message: string;
  mode: ConversationMode;
  suggestedQuestionId?: string;
  quickTopic?: string;
};

export type ConversationResponse = {
  conversationId: string;
  messageId: string;
  text: string;
  citations: ConversationMessage['citations'];
  recommendedActions: string[];
  requiresProfessionalHelp: boolean;
};

export interface ConversationEngine {
  respond(request: ConversationRequest): Promise<ConversationResponse>;
  history(conversationId: string): Promise<ConversationMessage[]>;
  archive(conversationId: string): Promise<void>;
}
