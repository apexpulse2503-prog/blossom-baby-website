export type VoiceSession = {
  id: string;
  conversationId: string;
  locale: string;
  inputFormat: string;
  outputVoice: string;
  status: 'initializing' | 'listening' | 'thinking' | 'speaking' | 'completed' | 'failed';
  startedAt: string;
  endedAt?: string;
};

export interface SpeechRecognitionProvider {
  transcribe(input: Blob, locale: string): Promise<{ text: string; confidence: number }>;
}

export interface SpeechSynthesisProvider {
  synthesize(input: { text: string; locale: string; voice: string }): Promise<Blob>;
}

export interface RealtimeVoiceProvider {
  connect(session: VoiceSession): Promise<{ connectionToken: string; expiresAt: string }>;
  disconnect(sessionId: string): Promise<void>;
}

export const voicePolicy = {
  explicitMicrophonePermission: true,
  doNotStoreRawAudioByDefault: true,
  transcriptConsentRequired: true,
  encryptedStreaming: true,
  interruptionSupport: true,
  maximumSessionMinutes: 30,
} as const;
