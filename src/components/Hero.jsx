import { useEffect, useRef } from 'react';
import { resolvePhotoAsset } from '../data/portfolioData';
import styles from './Hero.module.css';

const heroPoster = resolvePhotoAsset('/Wedding/Zeel/Wedding/DSC02084.jpg.jpeg').thumbSrc;

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Sound ON by default when browser permits, fallback muted otherwise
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
      // start muted and seamlessly unmute upon the very first tap/click/gesture.
      video.muted = true;
      video.play().catch(() => {});

      window.addEventListener('pointerdown', enableAudioOnGesture, { once: true });
      window.addEventListener('touchstart', enableAudioOnGesture, { once: true });
      window.addEventListener('click', enableAudioOnGesture, { once: true });
      window.addEventListener('keydown', enableAudioOnGesture, { once: true });
    });

    return () => {
      cleanupListeners();
    };
  }, []);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.sticky}>

        <img
          src={heroPoster}
          alt="Memories Photo Studio Wedding Cinema"
          width={900}
          height={600}
          decoding="async"
          fetchPriority="high"
          className={styles.posterImg}
        />

        <video
          ref={videoRef}
          className={styles.video}
          autoPlay
          loop
          muted
          playsInline
          webkit-playsinline="true"
          preload="metadata"
          poster={heroPoster}
        >
          <source src="/cinematic-hero.mp4" type="video/mp4" />
        </video>

        {/* Subtle, non-intrusive vignette framing */}
        <div className={styles.overlay} aria-hidden="true" />

        {/* Quiet bottom scroll cue */}
        <div className={styles.scrollHint}>
          <span>Scroll</span>
        </div>

      </div>
    </section>
  );
}
