import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { MessageSquareMore } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Message } from './hooks/useChat';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const { t } = useTranslation();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <div className="max-w-md space-y-4 md:space-y-6 opacity-50">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-stone-50 rounded-[2rem] md:rounded-[2.5rem] flex items-center justify-center mx-auto mb-4 md:mb-6 border border-stone-100 shadow-inner">
            <MessageSquareMore className="w-8 h-8 md:w-10 md:h-10 text-stone-300" strokeWidth={1.5} />
          </div>
          <h4 className="text-stone-700 font-black text-xl md:text-2xl tracking-tight">{t('chat.emptyTitle')}</h4>
          <p className="text-stone-400 text-xs md:text-sm leading-relaxed font-medium px-4">
            {t('chat.emptyDescription')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={scrollRef} 
      className="flex-1 p-4 md:p-8 overflow-y-auto w-full space-y-4 scroll-smooth custom-scrollbar"
    >
      <div className="max-w-3xl mx-auto w-full space-y-4 md:space-y-6 py-2 md:py-4">
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
          >
            <div className={`max-w-[85%] md:max-w-[80%] px-4 md:px-6 py-3 md:py-4 rounded-[20px] md:rounded-[24px] text-xs md:text-sm leading-relaxed shadow-sm 
                break-words
                ${
                    msg.role === 'user' 
                    ? 'bg-stone-800 text-white rounded-tr-none' 
                    : 'bg-white text-stone-700 border border-stone-100 rounded-tl-none'
                }`}
                >
                <div className={`prose prose-sm max-w-none ${msg.role === 'user' ? 'prose-invert text-white' : 'text-stone-700'}`}>
                    <ReactMarkdown>
                    {msg.content}
                    </ReactMarkdown>
                </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-stone-100 text-stone-400 px-5 py-2 md:px-6 md:py-3 rounded-full text-[10px] md:text-xs animate-pulse">
              {t('chat.thinking')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
