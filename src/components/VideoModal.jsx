import { useEffect, useRef } from 'react';
import styles from './VideoModal.module.css';

export default function VideoModal({ video, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    // Lock body scrolling while modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Keyboard navigation (ESC to close)
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!video) return null;

  return (
    <div 
      className={styles.backdrop} 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button 
          type="button" 
          className={styles.closeBtn} 
          onClick={onClose}
          aria-label="Close video player"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Video Player */}
        <div className={styles.playerWrapper}>
          <video
            ref={videoRef}
            src={video.videoUrl}
            controls
            autoPlay
            playsInline
            className={styles.videoPlayer}
            poster={video.thumbnail}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Video Info Footer */}
        <div className={styles.infoBar}>
          <div>
            <span className={styles.tag}>{video.tag || 'CINEMATIC FILM'}</span>
            <h3 className={styles.title}>{video.title}</h3>
            {video.subtitle && <p className={styles.subtitle}>{video.subtitle}</p>}
          </div>
          {video.duration && (
            <span className={styles.durationPill}>{video.duration}</span>
          )}
        </div>

      </div>
    </div>
  );
}
