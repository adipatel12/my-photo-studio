import { categories } from '../data/portfolioData';
import styles from './CategoryButtons.module.css';

export default function CategoryButtons({ onNavigate }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className="text-label">Collections</span>
        <h3 className={styles.sectionHeading}>Browse by Celebration</h3>
      </div>

      <div className={styles.grid}>
        {categories.map((cat) => (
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
            <div className={styles.frame}>
              <img
                src={cat.coverImage}
                alt={cat.name}
                width={cat.coverWidth || 900}
                height={cat.coverHeight || 1125}
                className={styles.bgImage}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className={styles.cardMeta}>
              <div className={styles.titleRow}>
                <h4 className={styles.name}>{cat.name}</h4>
                <span className={styles.arrow} aria-hidden="true">→</span>
              </div>
              <span className={styles.count}>
                {cat.videos.length} films · {cat.images.length} photographs
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
