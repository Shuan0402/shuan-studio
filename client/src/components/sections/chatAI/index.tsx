import { useTranslation } from 'react-i18next';
import type { SectionProps } from '../../../types/section';
import { SectionHeading } from '../../ui/SectionHeading';
import { Card } from '../../ui/Card';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { useChat } from './hooks/useChat';

export function ChatAI({ id, ref }: SectionProps) {
  const { t } = useTranslation();
  const { input, setInput, messages, isLoading, handleSend } = useChat();

  return (
    <section
      id={id}
      ref={ref}
      className="w-full h-full px-4 md:px-10 flex flex-col items-center py-6 md:py-10 overflow-hidden"
    >
      <SectionHeading>{t('chat.heading')}</SectionHeading>

      {/* 對話主容器 */}
      <Card className="relative flex-1 overflow-hidden flex flex-col min-h-0">
        <ChatMessages messages={messages} isLoading={isLoading} />

        <ChatInput
          input={input}
          setInput={setInput}
          onSend={handleSend}
          isLoading={isLoading}
        />
      </Card>
    </section>
  );
}
