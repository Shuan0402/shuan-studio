import type { ComponentType } from 'react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GithubIcon } from '../../ui/BrandIcons';
import type { ProjectItem } from '../../../data/projects';
import { inspectTargetProps } from '../../inspect/inspectTarget';

interface ProjectInfoProps {
  project: ProjectItem;
}

interface ProjectLinkProps {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

function ProjectLink({ href, label, icon: Icon }: ProjectLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center text-stone-500 hover:text-stone-900 transition-colors duration-300"
    >
      <span className="text-[10px] md:text-[11px] font-black tracking-[0.2em] uppercase border-b border-transparent group-hover:border-stone-900 pb-0.5 transition-all">
        {label}
      </span>
      <Icon className="w-3 h-3 md:w-3.5 md:h-3.5 ml-1.5 opacity-50 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}

interface TagListProps {
  title: string;
  items: string[];
  itemClassName: string;
}

function TagList({ title, items, itemClassName }: TagListProps) {
  return (
    <div>
      <h4 className="text-stone-400 text-[10px] font-black mb-2 md:mb-3 uppercase tracking-[0.2em]">
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <span
            key={i}
            className={`text-[10px] md:text-[11px] font-bold px-2.5 py-1 rounded-md border ${itemClassName}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectInfo({ project }: ProjectInfoProps) {
  const { t } = useTranslation();

  return (
    <div
      {...inspectTargetProps({ kind: 'project', title: project.title, detail: project.subtitle })}
      className="w-full md:w-1/2 h-auto md:h-full p-6 md:p-12 flex flex-col overflow-y-visible md:overflow-y-auto bg-white/60 md:bg-white/40">

      {/* 核心內容區 */}
      <div className="md:my-auto space-y-6 md:space-y-8">
        <div className="space-y-3 md:space-y-4">
          <h3 className="text-stone-800 text-2xl md:text-4xl font-black tracking-tight leading-tight">
            {project.title}
          </h3>
          <h4 className="text-stone-800 text-lg md:text-2xl font-black tracking-tight leading-tight">
            {project.subtitle}
          </h4>
          <p className="text-stone-500 text-sm md:text-lg leading-relaxed font-medium">
            {project.description}
          </p>
        </div>
      </div>

      {/* 技術棧與標籤區 */}
      <div className="grid grid-cols-1 gap-6 mt-6 md:mt-8">
        <TagList
          title={t('projects.technologies')}
          items={project.technologies}
          itemClassName="bg-blue-50 text-blue-600 border-blue-100"
        />
        <TagList
          title={t('projects.tags')}
          items={project.tags}
          itemClassName="bg-stone-100 text-stone-500 border-stone-200"
        />
      </div>

      {/* 外部連結按鈕區 */}
      <div className="flex items-center gap-6 md:gap-8 pt-8 md:pt-8 mt-6 md:mt-auto pb-8 md:pb-0">
        {project.liveLink && <ProjectLink href={project.liveLink} label={t('projects.website')} icon={ExternalLink} />}
        {project.githubLink && <ProjectLink href={project.githubLink} label={t('projects.github')} icon={GithubIcon} />}
      </div>
    </div>
  );
}
