import type { ConversationMode } from './types';

export type ConversationUIState = {
  mode: ConversationMode;
  status: 'idle' | 'typing' | 'listening' | 'responding' | 'error';
  suggestedQuestions: Array<{ id: string; label: string; topic: string }>;
  quickTopics: string[];
  historyEnabled: boolean;
  voiceInputEnabled: boolean;
  videoResponsesEnabled: boolean;
};

export const defaultConversationUIState: ConversationUIState = {
  mode: 'text',
  status: 'idle',
  suggestedQuestions: [],
  quickTopics: [],
  historyEnabled: true,
  voiceInputEnabled: false,
  videoResponsesEnabled: false,
};
