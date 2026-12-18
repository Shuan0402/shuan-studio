import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MAX_MESSAGE_LENGTH } from '../../../api/chat';

interface ChatInputProps {
  input: string;
  setInput: (val: string) => void;
  onSend: () => void;
  isLoading: boolean;
}

export function ChatInput({ input, setInput, onSend, isLoading }: ChatInputProps) {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white pl-4 pr-1.5 focus-within:border-stone-400 transition-colors">
      <input
        type="text"
        value={input}
        maxLength={MAX_MESSAGE_LENGTH}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          // Ignore Enter while an IME (e.g. Zhuyin/Pinyin) is composing;
          // keyCode 229 covers browsers that report isComposing=false on the confirming keystroke.
          if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return;
          onSend();
        }}
        placeholder={isLoading ? t('chat.thinking') : t('chat.placeholder')}
        aria-label={t('chat.placeholder')}
        className={`flex-1 min-w-0 bg-transparent py-3 text-base md:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none ${
          isLoading ? 'cursor-wait' : 'cursor-text'
        }`}
        disabled={isLoading}
      />
      <button
        type="button"
        onClick={onSend}
        aria-label={t('chat.send')}
        disabled={isLoading || !input.trim()}
        className="flex-none w-8 h-8 rounded-lg flex items-center justify-center bg-stone-800 text-white hover:bg-stone-700 disabled:bg-transparent disabled:text-stone-300 transition-colors"
      >
        <ArrowUp className="w-4 h-4" strokeWidth={2.25} />
      </button>
    </div>
  );
}
