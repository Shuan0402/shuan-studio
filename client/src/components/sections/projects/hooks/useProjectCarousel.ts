import { useState, useEffect, useCallback, useRef } from 'react';
import type { MouseEvent } from 'react';
import type { ProjectItem } from '../../../../data/projects';

export const useProjectCarousel = (projectsData: ProjectItem[]) => {
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [resetKey, setResetKey] = useState(0); 
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [volume, setVolume] = useState(1);

  const videoRef = useRef<HTMLVideoElement>(null);
  const projectContainerRef = useRef<HTMLDivElement>(null);

  const currentProject = projectsData[currentProjectIndex];

  useEffect(() => {
    const playVideo = async () => {
      if (currentProject.type === 'video' && isIntersecting && videoRef.current) {
        try {
          await videoRef.current.play();
          setIsVideoPlaying(true);
        } catch (err) {
          console.warn("Autoplay blocked or video error:", err);
        }
      }
    };

    const timeoutId = setTimeout(playVideo, 150);
    // Capture the element this effect run is about, so cleanup pauses that one.
    const video = videoRef.current;

    return () => {
      clearTimeout(timeoutId);
      if (video) {
        video.pause();
        setIsVideoPlaying(false);
      }
    };
  }, [currentProjectIndex, isIntersecting, currentProject.type]);

  useEffect(() => {
    if (isVideoPlaying || isHovering) return;

    const autoScrollTimer = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % projectsData.length);
    }, 5000);

    return () => clearInterval(autoScrollTimer);
  }, [isVideoPlaying, isHovering, projectsData.length, resetKey]);

  const handleManualAction = useCallback((index: number) => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setCurrentProjectIndex(index);
    setIsVideoPlaying(false);
    setResetKey((prev) => prev + 1);
  }, []);

  const goToNext = useCallback(() => {
    handleManualAction((currentProjectIndex + 1) % projectsData.length);
  }, [currentProjectIndex, handleManualAction, projectsData.length]);

  const goToPrev = useCallback(() => {
    handleManualAction((currentProjectIndex - 1 + projectsData.length) % projectsData.length);
  }, [currentProjectIndex, handleManualAction, projectsData.length]);

  const togglePlay = useCallback((e: MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsVideoPlaying(true);
      } else {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      }
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry.isIntersecting),
      { threshold: 0.5 }
    );

    if (projectContainerRef.current) {
      observer.observe(projectContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return {
    // Refs are returned separately from render state so components can read
    // `state` during render without touching ref objects.
    refs: {
      videoRef,
      projectContainerRef
    },
    state: {
      currentProjectIndex,
      isHovering,
      volume,
      isVideoPlaying,
      isIntersecting,
      resetKey
    },
    actions: {
      setIsHovering,
      setVolume,
      setIsVideoPlaying,
      goToNext,
      goToPrev,
      handleManualAction,
      togglePlay
    }
  };
};