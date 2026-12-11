import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resolvePhotoAsset } from '../data/portfolioData';
import CategoryButtons from './CategoryButtons';
import styles from './Portfolio.module.css';

gsap.registerPlugin(ScrollTrigger);

function featuredWork(id, title, category, originalPath, size) {
  const asset = resolvePhotoAsset(originalPath);
  return {
    id,
    title,
    category,
    img: asset.thumbSrc,
    width: asset.width,
    height: asset.height,
    alt: `${title} — ${asset.alt}`,
    size,
  };
}

const works = [
  featuredWork(1, 'Sacred Silhouette', 'Wedding', '/Wedding/Zeel/Wedding/03 Final Post/04.jpeg', 'large-portrait'),
  featuredWork(2, 'Golden Anticipation', 'Maternity', '/Baby Shower/Dr Arpita Maternity/07.jpg', 'small-square'),
  featuredWork(3, 'Winds of Forever', 'Pre-Wedding', '/Pre-wedding/Dhruvil Shah/02/07.jpg', 'medium-landscape'),
  featuredWork(4, 'Meadow Reverie', 'Pre-Wedding', '/Pre-wedding/Vijay & Urvi Pre wedding/DSC00840 copy.jpg', 'large-landscape'),
  featuredWork(5, 'Royal Ascent', 'Wedding', '/Wedding/Zeel/Wedding/DSC02109.jpg.jpeg', 'tall-portrait'),
];

export default function Portfolio({ onNavigate }) {
  const containerRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      containerRefs.current.forEach((el) => {
        if (!el) return;

        // Lightweight one-time entrance reveal (avoids continuous per-frame scrub/clipPath thrashing)
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="portfolio" className={styles.portfolioSection}>
      <div className="container">
        <div className={styles.introBlock}>
          <p className="text-label">Selected Work</p>
          <h2 className={styles.introStatement}>
            Life Moves Fast, We Make It Last.
          </h2>
        </div>

        <div className={styles.grid}>
          {works.map((work, i) => (
            <div
              key={work.id}
              className={`${styles.gridItem} ${styles[work.size]}`}
              ref={el => containerRefs.current[i] = el}
              data-cursor="VIEW"
            >
              <div className={styles.imageWrapper}>
                <img
                  src={work.img}
                  alt={work.alt}
                  width={work.width}
                  height={work.height}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <div className={styles.overlay}>
                  <p className={styles.workCategory}>{work.category}</p>
                  <h3 className={styles.workTitle}>{work.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Replaced View Full Archive with 4 Category Buttons */}
        <div className={styles.footer}>
          <CategoryButtons onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
