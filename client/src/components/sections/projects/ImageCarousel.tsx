import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { assetUrl } from '../../../utils/assetUrl';

interface ImageCarouselProps {
  images: string[];
  title: string;
  isActive: boolean;
  onComplete: () => void;
}

export function ImageCarousel({ images, title, isActive, onComplete }: ImageCarouselProps) {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Keep the latest onComplete without restarting the interval when it changes.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!isActive || images.length <= 1) return;

    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      if (index >= images.length) {
        // Shown every image once: rewind and hand control back to the parent.
        index = 0;
        onCompleteRef.current();
      }
      setCurrentIndex(index);
    }, 2000);

    return () => {
      clearInterval(timer);
      setCurrentIndex(0);
    };
  }, [images.length, isActive]);

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-xl">
      {images.map((img, index) => (
        <img
          key={index}
          src={assetUrl(img)}
          alt={t('projects.imageAlt', { title, index })}
          className={`absolute transition-opacity duration-1000 ease-in-out max-w-full max-h-full object-contain ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />
      ))}
    </div>
  );
}
