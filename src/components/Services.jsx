import { useState } from 'react';
import { resolvePhotoAsset } from '../data/portfolioData';
import styles from './Services.module.css';

function serviceItem(id, title, desc, originalPath) {
  const asset = resolvePhotoAsset(originalPath);
  return {
    id,
    title,
    desc,
    img: asset.thumbSrc,
    width: asset.width,
    height: asset.height,
    alt: `${title} — ${asset.alt}`,
  };
}

const services = [
  serviceItem('01', 'Wedding', 'Documentary & Editorial Coverage', '/Wedding/Zeel/Wedding/DSC02015.jpg.jpeg'),
  serviceItem('02', 'Portrait', 'Bridal, Couple & Studio Sessions', '/Wedding/Zeel/Wedding/DSC01920.jpg.jpeg'),
  serviceItem('03', 'Product', 'Commercial & Detail Commissions', '/Wedding/Prince/DSC01709 copy.jpg'),
  serviceItem('04', 'Events', 'Pre-Wedding, Maternity & Family Ceremonies', '/Wedding/Zeel/03/IMG_1793.JPEG'),
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeDisplayIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex;

  return (
    <section id="services" className={styles.servicesSection}>
      <div className={`container ${styles.container}`}>
        
        <div className={styles.textContent}>
          <span className="text-label">Services</span>
          <h2 className="text-display" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', marginBottom: '2.5rem', marginTop: '0.85rem' }}>
            What We Photograph
          </h2>

          {/* Mobile & Tablet Inline Service Preview (hidden on desktop where right-side reveal handles hover) */}
          <div className={styles.mobilePreview}>
            <img
              src={services[activeDisplayIndex].img}
              alt={services[activeDisplayIndex].alt}
              width={services[activeDisplayIndex].width}
              height={services[activeDisplayIndex].height}
              loading="lazy"
              decoding="async"
            />
          </div>

          <ul className={styles.list}>
            {services.map((svc, i) => {
              const isSelected = activeDisplayIndex === i;
              return (
                <li
                  key={svc.id}
                  className={`${styles.listItem} ${isSelected ? styles.listItemActive : ''}`}
                  onMouseEnter={() => setHoveredIndex(i)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setSelectedIndex(i)}
                  data-cursor="VIEW"
                >
                  <button
                    type="button"
                    className={styles.listButton}
                    onClick={() => setSelectedIndex(i)}
                    aria-pressed={isSelected}
                  >
                    <div className={styles.itemHeader}>
                      <span className={styles.itemNum}>{svc.id}</span>
                      <h3 className={styles.itemTitle}>{svc.title}</h3>
                    </div>
                    <p className={styles.itemDesc}>{svc.desc}</p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Desktop Hover Image Reveal Area */}
        <div className={styles.imageRevealArea}>
          {services.map((svc, i) => (
            <div
              key={svc.id}
              className={`${styles.imageWrapper} ${hoveredIndex === i ? styles.imageActive : ''}`}
            >
              <img
                src={svc.img}
                alt={svc.alt}
                width={svc.width}
                height={svc.height}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
