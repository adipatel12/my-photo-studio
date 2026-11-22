import { useEffect, useRef, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const videoRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => setIsLoaded(true);

    if (video.readyState >= 2) {
      setIsLoaded(true);
    } else {
      video.addEventListener('loadeddata', handleLoaded);
      video.addEventListener('canplay', handleLoaded);
    }

    // Sound ON by default
    video.muted = false;

    // Helper to ensure audio is enabled on the first user interaction if browser policy deferred it
    const enableAudioOnGesture = () => {
      if (video) {
        video.muted = false;
        video.play().catch(() => {});
      }
      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', enableAudioOnGesture);
      window.removeEventListener('touchstart', enableAudioOnGesture);
      window.removeEventListener('click', enableAudioOnGesture);
      window.removeEventListener('keydown', enableAudioOnGesture);
    };

    // Attempt to play with sound immediately
    video.play().then(() => {
      video.muted = false;
    }).catch(() => {
      // If browser Autoplay Policy requires user interaction first,
      // start muted and seamlessly unmute upon the very first tap/click/scroll.
      video.muted = true;
      video.play().catch(() => {});

      window.addEventListener('pointerdown', enableAudioOnGesture, { once: true });
      window.addEventListener('touchstart', enableAudioOnGesture, { once: true });
      window.addEventListener('click', enableAudioOnGesture, { once: true });
      window.addEventListener('keydown', enableAudioOnGesture, { once: true });
    });

    return () => {
      video.removeEventListener('loadeddata', handleLoaded);
      video.removeEventListener('canplay', handleLoaded);
      cleanupListeners();
    };
  }, []);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.sticky}>

        {!isLoaded && (
          <div className={styles.loader}>
            <span>Loading Experience...</span>
          </div>
        )}

        <video
          ref={videoRef}
          className={styles.video}
          autoPlay
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setIsLoaded(true)}
        >
          <source src="/cinematic-hero.mp4" type="video/mp4" />
        </video>

        {/* Subtle, non-intrusive vignette framing */}
        <div className={styles.overlay} aria-hidden="true" />

        {/* Elegant centered scroll indicator */}
        <div className={styles.scrollHint}>
          <span>SCROLL TO EXPLORE</span>
          <span className={styles.scrollArrow}>↓</span>
        </div>

      </div>
    </section>
  );
}
