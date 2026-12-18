import { useEffect } from 'react';
import type { MouseEvent, RefObject } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ImageCarousel } from './ImageCarousel';
import { assetUrl } from '../../../utils/assetUrl';
import type { ProjectItem } from '../../../data/projects';

interface ProjectMediaProps {
  project: ProjectItem;
  isActive: boolean;
  isIntersecting: boolean;
  volume: number;
  setVolume: (v: number) => void;
  onVideoEnd: () => void;
  onVideoPlay: (playing: boolean) => void;
  videoRef?: RefObject<HTMLVideoElement | null>;
  onTogglePlay: (e: MouseEvent) => void;
}

export function ProjectMedia({
  project,
  isActive,
  isIntersecting,
  volume,
  setVolume,
  onVideoEnd,
  onVideoPlay,
  videoRef,
  onTogglePlay
}: ProjectMediaProps) {
  const { t } = useTranslation();
  
  useEffect(() => {
    if (isActive && videoRef?.current) {
      videoRef.current.volume = volume;
    }
  }, [volume, isActive, videoRef]);

  return (
    <div className="w-full md:w-5/8 h-auto md:h-full flex items-center justify-center p-6 md:p-12 relative group overflow-hidden bg-stone-100/50">
      
      {project.type === 'video' ? (
        <div className="relative w-full aspect-video z-20">
          <video
            key={project.title}
            src={assetUrl(project.image[0])}
            ref={videoRef}
            onClick={onTogglePlay}
            className="w-full h-full rounded-xl shadow-xl md:shadow-2xl cursor-pointer object-contain md:object-cover"
            onPlay={() => onVideoPlay(true)}
            onPause={() => onVideoPlay(false)}
            onEnded={onVideoEnd}
            autoPlay={isIntersecting && isActive}
            muted={volume === 0}
            playsInline
          />

          {/* 音量控制條 */}
          <div className="absolute top-2 right-2 md:top-4 md:right-4 flex items-center gap-2 bg-black/40 backdrop-blur-md p-1.5 md:p-2 rounded-full transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100">
            <div className="flex items-center group/volume overflow-hidden max-w-[32px] md:max-w-[40px] hover:max-w-[150px] transition-all duration-500 ease-in-out">
              <Volume2 className="w-4 h-4 md:w-5 md:h-5 text-white ml-2 flex-shrink-0" />
              
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label={t('projects.volume')}
                onMouseDown={(e) => e.stopPropagation()}
                className="w-20 md:w-24 h-1 mx-2 md:mx-3 bg-white/30 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>
          </div>

          {/* 播放圖標 */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white/10 backdrop-blur-sm p-3 md:p-4 rounded-full border border-white/20">
              <Play className="w-6 h-6 md:w-8 md:h-8 text-white/80" fill="currentColor" />
            </div>
          </div>
        </div>
      ) : (
        <div className="relative w-full aspect-video z-20">
            <div className="w-full h-full flex items-center justify-center overflow-hidden">
            <ImageCarousel 
                images={project.image} 
                title={project.title} 
                isActive={isActive} 
                onComplete={onVideoEnd}
            />
            </div>
        </div>
      )}
    </div>
  );
}
