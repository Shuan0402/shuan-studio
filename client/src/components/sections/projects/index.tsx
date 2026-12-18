import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useProjects } from '../../../hooks/useContent';
import type { SectionProps } from '../../../types/section';
import { useSwipe } from '../../../hooks/useSwipe';
import { SectionHeading } from '../../ui/SectionHeading';
import { Card } from '../../ui/Card';
import { ProjectMedia } from './ProjectMedia';
import { ProjectInfo } from './ProjectInfo';
import { useProjectCarousel } from './hooks/useProjectCarousel';

const NAV_BUTTON_BASE =
  'absolute top-[150px] md:top-1/2 -translate-y-1/2 bg-white/60 md:bg-white/20 hover:bg-white/40 backdrop-blur-md text-stone-800 p-3 md:p-4 rounded-full transition-all duration-500 z-30 shadow-lg border border-white/50';

export function Projects({ id, ref }: SectionProps) {
  const { t } = useTranslation();
  const projects = useProjects();
  const { refs, state, actions } = useProjectCarousel(projects);
  const { videoRef, projectContainerRef } = refs;

  const swipeHandlers = useSwipe({
    onSwipeLeft: actions.goToNext,
    onSwipeRight: actions.goToPrev,
    threshold: 50
  });

  const navVisibility = state.isHovering ? 'opacity-100' : 'opacity-100 md:opacity-0';

  return (
    <section
      id={id}
      ref={ref}
      className="w-full h-auto md:h-full px-4 md:px-10 flex flex-col items-center py-10 overflow-x-hidden"
      onMouseEnter={() => actions.setIsHovering(true)}
      onMouseLeave={() => actions.setIsHovering(false)}
    >
      <SectionHeading>{t('projects.heading')}</SectionHeading>

      {/* 輪播主容器 */}
      <Card
        ref={projectContainerRef}
        {...swipeHandlers}
        className="relative h-auto md:h-full overflow-hidden"
      >
        <div
          className="w-full h-full flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${state.currentProjectIndex * 100}%)` }}
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="flex-shrink-0 w-full h-full flex flex-col md:flex-row"
            >
              {/* 媒體內容區 (影片/圖片) */}
              <ProjectMedia
                project={project}
                isActive={index === state.currentProjectIndex}
                isIntersecting={state.isIntersecting}
                volume={state.volume}
                setVolume={actions.setVolume}
                onVideoEnd={actions.goToNext}
                onVideoPlay={actions.setIsVideoPlaying}
                videoRef={index === state.currentProjectIndex ? videoRef : undefined}
                onTogglePlay={actions.togglePlay}
              />

              {/* 文字資訊區 */}
              <ProjectInfo project={project} />
            </div>
          ))}
        </div>

        {/* 導航按鈕：左 */}
        <button
          onClick={actions.goToPrev}
          aria-label={t('projects.previous')}
          className={`${NAV_BUTTON_BASE} left-2 md:left-4 ${navVisibility}`}
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={2.5} />
        </button>

        {/* 導航按鈕：右 */}
        <button
          onClick={actions.goToNext}
          aria-label={t('projects.next')}
          className={`${NAV_BUTTON_BASE} right-2 md:right-4 ${navVisibility}`}
        >
          <ChevronRight className="h-6 w-6" strokeWidth={2.5} />
        </button>

        {/* 底部分頁指示器 */}
        <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 md:space-x-4 z-30">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => actions.handleManualAction(index)}
              aria-label={project.title}
              className={`transition-all duration-500 rounded-full ${
                index === state.currentProjectIndex
                  ? 'w-6 md:w-10 h-1.5 md:h-2 bg-stone-800'
                  : 'w-1.5 md:w-2 h-1.5 md:h-2 bg-stone-300 hover:bg-stone-400'
              }`}
            />
          ))}
        </div>
      </Card>
    </section>
  );
}
