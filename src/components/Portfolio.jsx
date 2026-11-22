import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CategoryButtons from './CategoryButtons';
import styles from './Portfolio.module.css';

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    id: 1,
    title: 'Ethereal Shadows',
    category: 'Fashion',
    img: 'https://images.unsplash.com/photo-1512316635851-4ea892790933?q=80&w=2000&auto=format&fit=crop',
    size: 'large-portrait'
  },
  {
    id: 2,
    title: 'Urban Silence',
    category: 'Street',
    img: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2000&auto=format&fit=crop',
    size: 'small-square'
  },
  {
    id: 3,
    title: 'Golden Hour',
    category: 'Portrait',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2000&auto=format&fit=crop',
    size: 'medium-landscape'
  },
  {
    id: 4,
    title: 'Monochrome',
    category: 'Editorial',
    img: 'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?q=80&w=2000&auto=format&fit=crop',
    size: 'large-landscape'
  },
  {
    id: 5,
    title: 'Avant Garde',
    category: 'Conceptual',
    img: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop',
    size: 'tall-portrait'
  }
];

export default function Portfolio({ onNavigate }) {
  const containerRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      containerRefs.current.forEach((el) => {
        if (!el) return;
        const img = el.querySelector('img');
        
        // Image reveal (clip-path)
        gsap.fromTo(el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            }
          }
        );

        // Subtle image scale parallax
        if (img) {
          gsap.fromTo(img,
            { scale: 1.15 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="portfolio" className={styles.portfolioSection}>
      <div className="container">
        <div className={styles.introBlock}>
          <p className="text-label">01 — SELECTED WORK</p>
          <h2 className={styles.introStatement}>
            MOMENTS, FRAMES AND STORIES<br />CAPTURED WITH INTENTION.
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
                <img src={work.img} alt={work.title} loading="lazy" />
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
