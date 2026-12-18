import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { SectionProps } from '../../../types/section';
import { SectionHeading } from '../../ui/SectionHeading';
import { Card } from '../../ui/Card';
import { ChatInfo, CHAT_INFO_ID } from './ChatInfo';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { QuickPrompts } from './QuickPrompts';
import type { ChatController } from './hooks/useChat';

interface ChatAIProps extends SectionProps {
  /** Chat state, owned by App so quick prompts and Inspect Mode can send questions too. */
  chat: ChatController;
  /** Turn on Inspect Mode (the floating button is hidden while the chat is on screen). */
  onStartInspect: () => void;
}

const textAction = (active = false) =>
  `text-[10px] md:text-[11px] font-black tracking-[0.2em] uppercase transition-colors ${
    active ? 'text-stone-800' : 'text-stone-400 hover:text-stone-800'
  }`;

/**
 * Same structure as Experience: a topic column on the left (a scrolling row on mobile),
 * the conversation on the right with a quiet toolbar, optional notes, messages and the composer.
 */
export function ChatAI({ id, ref, chat, onStartInspect }: ChatAIProps) {
  const { t } = useTranslation();
  const { messages, isLoading, ask } = chat;
  const [input, setInput] = useState('');
  const [infoOpen, setInfoOpen] = useState(false);

  // Asking something closes the notes so the answer has the room.
  const askAndCloseInfo = (question: string) => {
    setInfoOpen(false);
    ask(question);
  };

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    askAndCloseInfo(input);
    setInput('');
  };

  return (
    <section
      id={id}
      ref={ref}
      className="w-full h-full px-3 md:px-10 py-6 md:py-10 flex flex-col items-center overflow-hidden"
    >
      <SectionHeading>{t('chat.heading')}</SectionHeading>

      <Card className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
        <QuickPrompts onSelect={askAndCloseInfo} disabled={isLoading} />

        <div className="flex-1 min-w-0 min-h-0 flex flex-col">
          <div className="flex-none flex justify-end gap-5 px-5 md:px-10 pt-4 md:pt-6 pb-3">
            <button type="button" onClick={onStartInspect} title={t('inspect.open')} className={textAction()}>
              {t('chat.inspectButton')}
            </button>
            <button
              type="button"
              onClick={() => setInfoOpen((open) => !open)}
              aria-expanded={infoOpen}
              aria-controls={CHAT_INFO_ID}
              className={textAction(infoOpen)}
            >
              {infoOpen ? t('chat.info.close') : t('chat.info.toggle')}
            </button>
          </div>

          {infoOpen && <ChatInfo />}

          <ChatMessages messages={messages} isLoading={isLoading} />

          <div className="flex-none border-t border-stone-200 px-5 md:px-10 pt-3 md:pt-4 pb-3 md:pb-5">
            <div className="max-w-3xl mx-auto space-y-2">
              <ChatInput input={input} setInput={setInput} onSend={handleSend} isLoading={isLoading} />
              <p className="text-[10px] md:text-[11px] text-stone-400 leading-snug">{t('chat.footer')}</p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
