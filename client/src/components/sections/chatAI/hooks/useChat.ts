import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { sendChatMessage } from '../../../../api/chat';
import { useLanguage } from '../../../../i18n/useLanguage';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const useChat = () => {
  const { t } = useTranslation();
  const language = useLanguage();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const easterEggPattern = /never gonna give you up|rick roll|瑞克搖/i;

    if (easterEggPattern.test(input.trim())) {
        window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank');
        
        setInput('');
        return;
    }

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const reply = await sendChatMessage(userMsg, language);
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: t('chat.error') }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, t, language]);

  return {
    input,
    setInput,
    messages,
    isLoading,
    handleSend
  };
};