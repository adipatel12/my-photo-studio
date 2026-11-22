import { useState } from 'react';
import styles from './Services.module.css';

const services = [
  {
    id: '01',
    title: 'WEDDING',
    desc: 'Photography & Cinematic Films',
    img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: '02',
    title: 'PORTRAIT',
    desc: 'Character · Emotion · Identity',
    img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2000&auto=format&fit=crop'
  },
  {
    id: '03',
    title: 'PRODUCT',
    desc: 'Commercial Photography',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '04',
    title: 'EVENTS',
    desc: 'Moments Worth Remembering',
    img: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="services" className={styles.servicesSection}>
      <div className={`container ${styles.container}`}>
        
        <div className={styles.textContent}>
          <span className="text-label">Expertise</span>
          <h2 className="text-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '4rem', marginTop: '1rem' }}>
            OUR SERVICES
          </h2>

          <ul className={styles.list}>
            {services.map((svc, i) => (
              <li 
                key={svc.id} 
                className={styles.listItem}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                data-cursor="VIEW"
              >
                <div className={styles.itemHeader}>
                  <span className={styles.itemNum}>{svc.id}</span>
                  <h3 className={styles.itemTitle}>{svc.title}</h3>
                </div>
                <p className={styles.itemDesc}>{svc.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Hover Image Reveal Area */}
        <div className={styles.imageRevealArea}>
          {services.map((svc, i) => (
            <div 
              key={svc.id}
              className={`${styles.imageWrapper} ${hoveredIndex === i ? styles.imageActive : ''}`}
            >
              <img src={svc.img} alt={svc.title} loading="lazy" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
