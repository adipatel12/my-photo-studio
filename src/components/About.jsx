import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resolvePhotoAsset } from '../data/portfolioData';
import styles from './About.module.css';

const aboutPortrait = resolvePhotoAsset('/Pre-wedding/Vijay & Urvi Pre wedding/DSC00803 copy.jpg');

gsap.registerPlugin(ScrollTrigger);

const specialties = [
  'Wedding Photography & Cinematography',
  'Pre-Wedding Photography',
  'Maternity Photoshoots',
  'Baby Shower Photography',
  'Engagement Photoshoots'
];

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0.65, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Column: Editorial Studio Story */}
        <div ref={textRef} className={styles.textContent}>
          
          <div className={styles.headerBlock}>
            <span className="text-label">About the Studio</span>
            <h2 className={styles.statement}>
              Memories Photo Studio
            </h2>
            <p className={styles.founderGreeting}>
              Founded by <strong className={styles.strongText}>Rajesh</strong> — over seven years of wedding photography and candid cinematography.
            </p>
          </div>

          {/* Quiet Typographic Credentials */}
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>7+ Years</span>
              <span className={styles.statLabel}>In the field</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>300+</span>
              <span className={styles.statLabel}>Weddings covered</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>Candid</span>
              <span className={styles.statLabel}>Photo & Cinema</span>
            </div>
          </div>

          {/* Authentic Narrative */}
          <div className={styles.description}>
            <p>
              With more than seven years behind the camera and over 300 weddings documented, my focus has always been on real human emotion rather than staged poses.
            </p>
            <p>
              From quiet morning preparations to late-night family celebrations, we photograph and film each day as it unfolds naturally — keeping the colors true and the memories honest.
            </p>
          </div>

          {/* Specialties List */}
          <div className={styles.specialtiesBlock}>
            <h4 className={styles.subHeading}>Focus Areas</h4>
            <ul className={styles.specialtiesList}>
              {specialties.map((spec) => (
                <li key={spec} className={styles.specialtyItem}>
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          {/* Founder Note */}
          <div className={styles.visionBox}>
            <blockquote className={styles.visionQuote}>
              “Our aim is straightforward: pay close attention to the people in front of us, respect the rhythm of the day, and deliver photographs that still feel honest decades from now.”
            </blockquote>
            <div className={styles.signature}>
              <span className={styles.sigName}>— Rajesh</span>
              <span className={styles.sigRole}>Founder, Memories Photo Studio</span>
            </div>
          </div>

          <div>
            <a href="#contact" className="btn-primary" data-cursor="CONNECT">
              Get in Touch with Rajesh
            </a>
          </div>

        </div>

        {/* Right Column: Clean, Unobstructed Portrait */}
        <div className={styles.imageBlock}>
          <div className={styles.imageWrapper}>
            <img 
              ref={imageRef}
              src={aboutPortrait.thumbSrc} 
              alt="Memories Photo Studio - Candid Photography & Cinematography" 
              width={aboutPortrait.width}
              height={aboutPortrait.height}
              loading="lazy" 
              decoding="async"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
