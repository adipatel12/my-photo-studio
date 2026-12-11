import { useState, useEffect } from 'react';
import { categories, getCategoryBySlug } from '../data/portfolioData';
import VideoModal from './VideoModal';
import ImageLightbox from './ImageLightbox';
import styles from './CategoryPortfolioPage.module.css';

export default function CategoryPortfolioPage({ categorySlug, onNavigate }) {
  const category = getCategoryBySlug(categorySlug) || categories[0];

  const [activeVideo, setActiveVideo] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [categorySlug]);

  return (
    <div className={styles.page}>
      
      {/* ── TOP HERO BANNER & BREADCRUMBS ── */}
      <section className={styles.heroSection}>
        <div className="container">
          
          {/* Breadcrumb Navigation Bar */}
          <div className={styles.breadcrumbBar}>
            <button 
              type="button" 
              className={styles.backBtn}
              onClick={() => onNavigate('/')}
              data-cursor="HOME"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              <span>Back to Overview</span>
            </button>

            <div className={styles.breadcrumbs}>
              <span onClick={() => onNavigate('/')} className={styles.breadLink}>HOME</span>
              <span className={styles.breadDivider}>/</span>
              <span onClick={() => onNavigate('/')} className={styles.breadLink}>PORTFOLIO</span>
              <span className={styles.breadDivider}>/</span>
              <span className={styles.breadActive}>{category.name.toUpperCase()}</span>
            </div>
          </div>

          {/* Category Switcher Tabs */}
          <div className={styles.categorySwitcher}>
            {categories.map((cat) => {
              const isActive = cat.slug === category.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.switchPill} ${isActive ? styles.switchPillActive : ''}`}
                  onClick={() => onNavigate(`/portfolio/${cat.slug}`)}
                  data-cursor="SWITCH"
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Category Title & Tagline */}
          <div className={styles.headerContent}>
            <span className="text-label" style={{ color: 'var(--color-accent-warm)' }}>{category.badge}</span>
            <h1 className={styles.heroTitle}>{category.title}</h1>
            <p className={styles.heroTagline}>{category.tagline}</p>

            <div className={styles.statsRow}>
              <span>{category.videos.length} Films</span>
              <span className={styles.dot}>·</span>
              <span>{category.images.length} Photographs</span>
            </div>
          </div>

        </div>
      </section>

      {/* ── SECTION 1: VIDEO PORTFOLIO ── */}
      <section className={styles.videoSection}>
        <div className="container">
          
          <div className={styles.sectionHeader}>
            <div>
              <span className="text-label">Motion</span>
              <h2 className={styles.sectionTitle}>Selected Films</h2>
            </div>
            <p className={styles.sectionDesc}>
              Highlights edited with natural sound, atmosphere, and pacing.
            </p>
          </div>

          <div className={styles.videoGrid}>
            {category.videos.map((vid) => (
              <div 
                key={vid.id} 
                className={styles.videoCard}
                onClick={() => setActiveVideo(vid)}
                data-cursor="PLAY"
              >
                {/* Thumbnail Container */}
                <div className={styles.videoThumbWrapper}>
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    width={vid.thumbWidth || 900}
                    height={vid.thumbHeight || 600}
                    className={styles.videoThumb}
                    loading="lazy"
                    decoding="async"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className={styles.playOverlay}>
                    <div className={styles.playButton}>
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>
                  </div>

                  {/* Top Badges */}
                  <div className={styles.thumbBadges}>
                    <span className={styles.tagBadge}>{vid.tag}</span>
                    <span className={styles.durationBadge}>{vid.duration}</span>
                  </div>
                </div>

                {/* Video Info */}
                <div className={styles.videoMeta}>
                  <h3 className={styles.videoTitle}>{vid.title}</h3>
                  {vid.subtitle && <p className={styles.videoSubtitle}>{vid.subtitle}</p>}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── SECTION 2: IMAGE PORTFOLIO ── */}
      <section className={styles.imageSection}>
        <div className="container">
          
          <div className={styles.sectionHeader}>
            <div>
              <span className="text-label">Stills</span>
              <h2 className={styles.sectionTitle}>Photographs</h2>
            </div>
            <p className={styles.sectionDesc}>
              Select any photograph to view full screen.
            </p>
          </div>

          <div className={styles.imageGrid}>
            {category.images.map((img, idx) => (
              <div 
                key={img.id}
                className={`${styles.imageCard} ${styles[img.aspect || 'portrait']}`}
                onClick={() => setLightboxIndex(idx)}
                data-cursor="VIEW"
              >
                <div className={styles.photoWrapper}>
                  <img
                    src={img.src}
                    alt={img.alt || img.title}
                    width={img.width || 900}
                    height={img.height || 1125}
                    className={styles.photo}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <div className={styles.photoOverlay}>
                    <span className={styles.expandIcon}>⤢</span>
                    <h4 className={styles.photoTitle}>{img.title}</h4>
                    <p className={styles.photoCaption}>{img.caption}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── SECTION 3: INQUIRY BANNER ── */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <span className="text-label" style={{ color: 'var(--color-accent-warm)' }}>Inquiries</span>
            <h3 className={styles.ctaHeading}>Planning an upcoming celebration?</h3>
            <p className={styles.ctaSub}>
              Get in touch to check availability for {category.name.toLowerCase()} photography and film coverage.
            </p>
            <button 
              type="button" 
              className="btn-primary" 
              onClick={() => onNavigate('/#contact')}
              data-cursor="CONTACT"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* ── MODALS ── */}
      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}

      {lightboxIndex !== null && (
        <ImageLightbox 
          images={category.images} 
          currentIndex={lightboxIndex} 
          onClose={() => setLightboxIndex(null)}
          onIndexChange={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}

    </div>
  );
}
