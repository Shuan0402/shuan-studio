import type { ExperienceCategoryId, ExperienceItem } from '../../../data/experience';
import { inspectTargetProps } from '../../inspect/inspectTarget';

const LIST_FADE_MASK = 'linear-gradient(to bottom, transparent, black 30px, black calc(100% - 30px), transparent)';

interface ExperienceCardProps {
  item: ExperienceItem;
  category: ExperienceCategoryId;
}

function ExperienceCard({ item, category }: ExperienceCardProps) {
  return (
    <div
      {...inspectTargetProps({ kind: category, title: item.title, detail: item.period })}
      className="group bg-white/60 border border-stone-100 px-6 md:px-8 py-4 rounded-2xl hover:shadow-sm transition-all">
      <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-3 md:mb-4 gap-1 md:gap-4">
        <h4 className="text-stone-800 font-black text-base md:text-lg group-hover:text-blue-600 transition-colors">
          {item.title}
        </h4>
        {item.period && (
          <span className="text-stone-400 font-mono text-[10px] md:text-[11px] uppercase">
            {item.period}
          </span>
        )}
      </div>
      <p className="text-stone-500 text-xs md:text-sm leading-relaxed font-medium">
        {item.desc}
      </p>
    </div>
  );
}

interface ExperienceListProps {
  items: ExperienceItem[];
  category: ExperienceCategoryId;
}

export function ExperienceList({ items, category }: ExperienceListProps) {
  return (
    <div
      className="animate-fade-in h-auto md:h-full overflow-y-visible md:overflow-y-auto md:pr-4 custom-scrollbar"
      style={{ maskImage: LIST_FADE_MASK, WebkitMaskImage: LIST_FADE_MASK }}
    >
      <div className="grid gap-4 py-4 md:py-8">
        {items.map((item) => (
          <ExperienceCard key={item.id} item={item} category={category} />
        ))}
      </div>
    </div>
  );
}
