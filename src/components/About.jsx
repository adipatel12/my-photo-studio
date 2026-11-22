import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './About.module.css';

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
    const ctx = gsap.context(() => {
      // Fade in text content
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, 
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%'
          }
        }
      );

      // Subtle parallax on portrait
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { y: '-8%' },
          {
            y: '8%',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.aboutSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Column: Text & Story */}
        <div ref={textRef} className={styles.textContent}>
          
          <div className={styles.headerBlock}>
            <span className="text-label" style={{ color: '#d8c4a0' }}>ABOUT US — MEMORIES PHOTO STUDIO</span>
            <h2 className={styles.statement}>
              CAPTURING MOMENTS,<br />
              <span className={styles.highlight}>CREATING MEMORIES.</span>
            </h2>
            <p className={styles.founderGreeting}>
              Hello! I'm <strong className={styles.strongText}>Rajesh</strong>, Founder of <span className={styles.brandText}>Memories Photo Studio</span>.
            </p>
          </div>

          {/* Stats Bar */}
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>7+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>300+</span>
              <span className={styles.statLabel}>Weddings Covered</span>
            </div>
            <div className={styles.statCard}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Candid & Cinematic</span>
            </div>
          </div>

          {/* Main Story Narrative */}
          <div className={styles.description}>
            <p>
              With over <strong>7+ years of experience</strong> in the photography and cinematography industry and <strong>300+ weddings covered</strong>, I specialize in capturing genuine emotions, beautiful moments, and timeless memories through my lens.
            </p>
            <p>
              My passion lies in <strong>Candid Photography and Cinematography</strong>, where every picture tells a story and every frame captures an emotion. I believe photography is not just about taking pictures; it's about preserving feelings and memories that last a lifetime.
            </p>
          </div>

          {/* Our Specialties */}
          <div className={styles.specialtiesBlock}>
            <h4 className={styles.subHeading}>OUR SPECIALTIES</h4>
            <div className={styles.specialtiesList}>
              {specialties.map((spec) => (
                <div key={spec} className={styles.specialtyPill}>
                  <span className={styles.pillDot}>✦</span>
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Vision Statement Quote */}
          <div className={styles.visionBox}>
            <h4 className={styles.visionTag}>OUR VISION</h4>
            <blockquote className={styles.visionQuote}>
              “At Memories Photo Studio, our goal is to turn your special moments into beautiful stories. From the smallest emotions to the biggest celebrations, we focus on every detail to deliver memories you will cherish forever.”
            </blockquote>
            <p className={styles.visionMotto}>
              Your Moments. Our Passion. Memories Forever.
            </p>
            <div className={styles.signature}>
              <span className={styles.sigName}>— Rajesh</span>
              <span className={styles.sigRole}>Founder, Memories Photo Studio</span>
            </div>
          </div>

          <div>
            <a href="#contact" className="btn-primary" data-cursor="CONNECT">
              Connect with Rajesh
            </a>
          </div>

        </div>

        {/* Right Column: Visual Portrait Block */}
        <div className={styles.imageBlock}>
          <div className={styles.imageWrapper}>
            <img 
              ref={imageRef}
              src="https://images.unsplash.com/photo-1554048665-8c3ba53644f6?q=80&w=1974&auto=format&fit=crop" 
              alt="Rajesh - Founder of Memories Photo Studio" 
              loading="lazy" 
            />
            
            {/* Experience Floating Badge */}
            <div className={styles.experienceBadge}>
              <span className={styles.badgeHighlight}>7+ YEARS</span>
              <span className={styles.badgeSub}>300+ Weddings Covered</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
