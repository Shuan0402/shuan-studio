import { SendHorizontal } from 'lucide-react';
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
    <div className="p-4 md:p-10 bg-stone-50/30 border-t border-stone-100 flex-none">
      <div className="max-w-3xl mx-auto">
        <div className="relative group">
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
            className={`w-full bg-white border border-stone-200 rounded-xl md:rounded-2xl px-5 md:px-7 py-4 md:py-5 pr-14 md:pr-16 text-base md:text-sm text-stone-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-stone-200 transition-all font-medium ${
              isLoading ? 'cursor-wait opacity-50' : 'cursor-text'
            }`}
            disabled={isLoading}
          />
          <button 
            onClick={onSend}
            aria-label={t('chat.send')}
            disabled={isLoading || !input.trim()}
            className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 p-2 text-stone-300 hover:text-stone-800 disabled:opacity-30 transition-colors"
          >
            <SendHorizontal className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
        
        <p className="text-[8px] md:text-[9px] text-stone-400 text-center mt-3 md:mt-4 font-bold uppercase tracking-[0.2em] opacity-50">
          {t('chat.footer')}
        </p>
      </div>
    </div>
  );
}
