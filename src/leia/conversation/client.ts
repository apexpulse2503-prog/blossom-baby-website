import type { ConversationRequest, ConversationResponse } from './types';
import { productionConfig } from '../../config/production.config';

export class LeiaConversationClient {
  constructor(private readonly endpoint: string) {}

  async send(request: ConversationRequest): Promise<ConversationResponse> {
    const response = await fetch(`${this.endpoint}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: JSON.stringify(request),
    });
    if (!response.ok) throw new Error('Leia conversation request failed');
    const payload = (await response.json()) as
      | ConversationResponse
      | { data: ConversationResponse };
    return 'data' in payload ? payload.data : payload;
  }
}

export function createLeiaConversationClient() {
  const endpoint = productionConfig.api.leia;
  return endpoint ? new LeiaConversationClient(endpoint.replace(/\/$/, '')) : null;
}
