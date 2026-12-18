import { useTranslation } from 'react-i18next';

export const CHAT_INFO_ID = 'chat-info-panel';

const SECTIONS = [
  ['chat.info.canAnswerTitle', 'chat.info.canAnswer'],
  ['chat.info.howToTitle', 'chat.info.howTo'],
  ['chat.info.limitsTitle', 'chat.info.limits'],
] as const;

/** "How it works" notes: three short blocks of plain text under small labels. */
export function ChatInfo() {
  const { t } = useTranslation();

  return (
    <div
      id={CHAT_INFO_ID}
      className="flex-none max-h-[45%] md:max-h-none overflow-y-auto custom-scrollbar border-b border-stone-200 px-5 md:px-10 pb-5 md:pb-6 animate-fade-in"
    >
      <dl className="max-w-3xl mx-auto grid gap-4 md:gap-8 md:grid-cols-3">
        {SECTIONS.map(([title, body]) => (
          <div key={title}>
            <dt className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400 mb-1.5">{t(title)}</dt>
            <dd className="text-xs md:text-[13px] leading-relaxed text-stone-600">{t(body)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
