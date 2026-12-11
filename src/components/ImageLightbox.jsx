import { useEffect, useRef } from 'react';
import styles from './ImageLightbox.module.css';

export default function ImageLightbox({ images, currentIndex, onClose, onIndexChange }) {
  const currentImage = images[currentIndex];
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  useEffect(() => {
    // Lock body scrolling
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Keyboard navigation: Left, Right, Escape
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onIndexChange((currentIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        onIndexChange((currentIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, images.length, onClose, onIndexChange]);

  if (!currentImage) return null;

  const handlePrev = (e) => {
    e?.stopPropagation();
    onIndexChange((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    onIndexChange((currentIndex + 1) % images.length);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <div 
      className={styles.backdrop} 
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Photo Lightbox"
    >
      {/* Top Bar with counter & close */}
      <div className={styles.topBar} onClick={(e) => e.stopPropagation()}>
        <span className={styles.counter}>
          {currentIndex + 1} / {images.length}
        </span>
        <button 
          type="button" 
          className={styles.closeBtn} 
          onClick={onClose}
          aria-label="Close Lightbox"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      {/* Main Image Container */}
      <div className={styles.imageContainer} onClick={(e) => e.stopPropagation()}>
        <img 
          key={currentImage.id}
          src={currentImage.fullSrc || currentImage.src} 
          alt={currentImage.alt || currentImage.title} 
          width={currentImage.fullWidth || currentImage.width}
          height={currentImage.fullHeight || currentImage.height}
          decoding="async"
          className={styles.mainImage}
        />
        
        {/* Caption Bar */}
        {(currentImage.title || currentImage.caption) && (
          <div className={styles.captionBar}>
            {currentImage.title && <h4 className={styles.imageTitle}>{currentImage.title}</h4>}
            {currentImage.caption && <p className={styles.imageCaption}>{currentImage.caption}</p>}
          </div>
        )}
      </div>

      {/* Prev / Next Navigation Buttons */}
      <div className={styles.navControls} onClick={(e) => e.stopPropagation()}>
        <button 
          type="button" 
          className={`${styles.navBtn} ${styles.prevBtn}`} 
          onClick={handlePrev}
          aria-label="Previous photo"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button 
          type="button" 
          className={`${styles.navBtn} ${styles.nextBtn}`} 
          onClick={handleNext}
          aria-label="Next photo"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

    </div>
  );
}
