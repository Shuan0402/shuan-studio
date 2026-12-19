import { useState, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { streamChatMessage } from '../../../../api/chat';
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

  /**
   * Stream the reply to `question` into the conversation. The assistant message is added
   * when the first piece arrives (until then the "thinking" indicator shows) and grows as
   * more arrives, re-rendering at most once per frame.
   */
  const streamReply = useCallback(async (question: string) => {
    let started = false;
    let pending = '';
    let frame = 0;

    const flush = () => {
      frame = 0;
      if (!pending) return;
      const text = pending;
      pending = '';
      if (!started) {
        started = true;
        setMessages(prev => [...prev, { role: 'assistant', content: text }]);
      } else {
        // While a reply streams, its message is always the last one.
        setMessages(prev => {
          const last = prev[prev.length - 1];
          return [...prev.slice(0, -1), { ...last, content: last.content + text }];
        });
      }
    };

    try {
      await streamChatMessage(question, language, (text) => {
        pending += text;
        frame ||= requestAnimationFrame(flush);
      });
      cancelAnimationFrame(frame);
      flush();
      if (!started) throw new Error('Empty reply');
    } catch {
      cancelAnimationFrame(frame);
      flush();
      // Keep whatever part of the reply arrived, and say that it broke off.
      setMessages(prev => [...prev, { role: 'assistant', content: t('chat.error') }]);
    }
  }, [t, language]);

  const run = useCallback(async (first: string) => {
    busyRef.current = true;
    setIsLoading(true);

    // Send the question, then anything that was asked while waiting for the reply.
    let next: string | null = first;
    while (next) {
      const question: string = next;
      setMessages(prev => [...prev, { role: 'user', content: question }]);
      await streamReply(question);
      next = queuedRef.current;
      queuedRef.current = null;
    }

    busyRef.current = false;
    setIsLoading(false);
  }, [streamReply]);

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
