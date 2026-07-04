import type { ReactNode } from 'react';
import type { ConversationMode } from '../conversation/types';

type ConversationInterfaceProps = {
  mode: ConversationMode;
  status: 'idle' | 'typing' | 'listening' | 'responding' | 'error';
  suggestedQuestions: Array<{ id: string; label: string }>;
  quickTopics: string[];
  history: ReactNode;
  messages: ReactNode;
  composer: ReactNode;
  onSuggestedQuestion: (id: string) => void;
  onQuickTopic: (topic: string) => void;
};

export default function ConversationInterface({
  mode,
  status,
  suggestedQuestions,
  quickTopics,
  history,
  messages,
  composer,
  onSuggestedQuestion,
  onQuickTopic,
}: ConversationInterfaceProps) {
  return (
    <div data-leia-conversation-status={status} data-leia-conversation-mode={mode}>
      <div>{history}</div>
      <div aria-live="polite">{messages}</div>
      {quickTopics.length > 0 && (
        <div>
          {quickTopics.map((topic) => (
            <button key={topic} type="button" onClick={() => onQuickTopic(topic)}>
              {topic}
            </button>
          ))}
        </div>
      )}
      {suggestedQuestions.length > 0 && (
        <div>
          {suggestedQuestions.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => onSuggestedQuestion(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {status === 'typing' || status === 'responding' ? (
        <div role="status" aria-live="polite" />
      ) : null}
      <div>{composer}</div>
    </div>
  );
}
