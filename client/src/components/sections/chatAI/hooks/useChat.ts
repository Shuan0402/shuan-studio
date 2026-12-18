import { useState, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { sendChatMessage } from '../../../../api/chat';
import { useLanguage } from '../../../../i18n/useLanguage';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const EASTER_EGG_PATTERN = /never gonna give you up|rick roll|瑞克搖/i;

/**
 * Conversation state for the ChatAI section. Lives in App so other parts of the page
 * (quick prompts, Inspect Mode) can send questions through `ask`. The text box keeps its
 * own state inside ChatAI, so typing does not re-render the whole page.
 */
export const useChat = () => {
  const { t } = useTranslation();
  const language = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Refs so `ask` always sees the latest state, even when called right after another `ask`.
  const busyRef = useRef(false);
  const queuedRef = useRef<string | null>(null);

  const run = useCallback(async (first: string) => {
    busyRef.current = true;
    setIsLoading(true);

    // Send the question, then anything that was asked while waiting for the reply.
    let next: string | null = first;
    while (next) {
      const question: string = next;
      setMessages(prev => [...prev, { role: 'user', content: question }]);
      try {
        const reply = await sendChatMessage(question, language);
        setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      } catch {
        setMessages(prev => [...prev, { role: 'assistant', content: t('chat.error') }]);
      }
      next = queuedRef.current;
      queuedRef.current = null;
    }

    busyRef.current = false;
    setIsLoading(false);
  }, [t, language]);

  /**
   * Send a question. If a reply is still loading, the question is queued and sent right
   * after it (only the latest queued question is kept).
   */
  const ask = useCallback((question: string) => {
    const text = question.trim();
    if (!text) return;

    if (EASTER_EGG_PATTERN.test(text)) {
      window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank', 'noopener,noreferrer');
      return;
    }

    if (busyRef.current) {
      queuedRef.current = text;
      return;
    }
    void run(text);
  }, [run]);

  return { messages, isLoading, ask };
};

export type ChatController = ReturnType<typeof useChat>;
