import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { useTranslation } from 'react-i18next';
import type { Message } from './hooks/useChat';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

function AssistantLabel() {
  const { t } = useTranslation();
  return (
    <p className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400 mb-2">{t('chat.assistantLabel')}</p>
  );
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const countRef = useRef(0);
  // The "thinking" line only shows until the first piece of the reply arrives.
  const isWaiting = isLoading && messages.at(-1)?.role !== 'assistant';

  useEffect(() => {
    const el = scrollRef.current;
    const added = messages.length !== countRef.current;
    countRef.current = messages.length;
    if (!el) return;
    if (added || isWaiting) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    } else if (el.scrollHeight - el.scrollTop - el.clientHeight < 120) {
      // A reply is growing: follow it, unless the visitor has scrolled up to read.
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isWaiting]);

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 md:px-10">
        <div className="min-h-full max-w-3xl mx-auto flex flex-col justify-center py-8">
          <h4 className="text-stone-800 font-black text-2xl md:text-4xl tracking-tight leading-tight">
            {t('chat.emptyTitle')}
          </h4>
          <p className="mt-3 md:mt-4 max-w-xl text-stone-500 text-sm md:text-base leading-relaxed">
            {t('chat.emptyDescription')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      aria-live="polite"
      className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 md:px-10 py-6 md:py-8"
    >
      <div className="max-w-3xl mx-auto w-full space-y-6 md:space-y-8">
        {messages.map((msg, i) =>
          msg.role === 'user' ? (
            <div key={i} className="flex justify-end animate-fade-in">
              <p className="max-w-[85%] md:max-w-[70%] px-4 py-2.5 rounded-2xl bg-stone-100 text-stone-800 text-sm leading-relaxed break-words whitespace-pre-wrap">
                {msg.content}
              </p>
            </div>
          ) : (
            <div key={i} className="animate-fade-in">
              <AssistantLabel />
              <div className="prose prose-sm md:prose-base prose-stone max-w-none break-words prose-p:my-2 prose-ul:my-2 prose-li:my-0.5 prose-headings:mt-4 prose-headings:mb-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          ),
        )}

        {isWaiting && (
          <div className="animate-fade-in">
            <AssistantLabel />
            <p className="text-sm text-stone-400 animate-pulse">{t('chat.thinking')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
