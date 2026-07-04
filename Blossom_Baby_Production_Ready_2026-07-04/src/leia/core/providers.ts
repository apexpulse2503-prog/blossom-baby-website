import type { LeiaRequestContext, LeiaResponseMetadata } from './types';

export type ModelTask =
  | 'conversation'
  | 'classification'
  | 'embedding'
  | 'recommendation'
  | 'summarization'
  | 'speech-recognition'
  | 'speech-synthesis'
  | 'vision'
  | 'document-analysis';

export type ModelRequest = {
  task: ModelTask;
  input: unknown;
  locale: string;
  maximumOutputTokens?: number;
  temperature?: number;
  responseSchema?: Record<string, unknown>;
};

export interface AIModelProvider {
  id: string;
  supports(task: ModelTask, locale: string): boolean;
  execute(
    request: ModelRequest,
    context: LeiaRequestContext,
  ): Promise<{ output: unknown; metadata: LeiaResponseMetadata }>;
}

const providers = new Map<string, AIModelProvider>();

export function registerAIModelProvider(provider: AIModelProvider) {
  providers.set(provider.id, provider);
}

export function getAIModelProvider(id: string) {
  return providers.get(id);
}

export function listCompatibleProviders(task: ModelTask, locale: string) {
  return [...providers.values()].filter((provider) => provider.supports(task, locale));
}
