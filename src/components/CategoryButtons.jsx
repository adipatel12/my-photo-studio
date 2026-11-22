import { categories } from '../data/portfolioData';
import styles from './CategoryButtons.module.css';

export default function CategoryButtons({ onNavigate }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className="text-label">EXPLORE ARCHIVE</span>
        <h3 className={styles.sectionHeading}>SELECT A PORTFOLIO</h3>
      </div>

      <div className={styles.grid}>
        {categories.map((cat, index) => (
          <a
            key={cat.id}
            href={`/portfolio/${cat.slug}`}
            className={styles.card}
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) {
                onNavigate(`/portfolio/${cat.slug}`);
              }
            }}
            data-cursor="EXPLORE"
          >
            {/* Background image preview with darkened gradient */}
            <div className={styles.bgWrapper}>
              <img src={cat.coverImage} alt={cat.name} className={styles.bgImage} loading="lazy" />
              <div className={styles.bgOverlay} />
            </div>

            {/* Content */}
            <div className={styles.cardContent}>
              <div className={styles.cardTop}>
                <span className={styles.index}>0{index + 1}</span>
                <span className={styles.badge}>{cat.videos.length} FILMS · {cat.images.length} PHOTOS</span>
              </div>
              
              <div className={styles.cardBottom}>
                <h4 className={styles.name}>{cat.name}</h4>
                <div className={styles.ctaRow}>
                  <span className={styles.ctaText}>View Gallery</span>
                  <span className={styles.arrow}>→</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
