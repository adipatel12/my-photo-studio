import Logo from './Logo';
import { categories } from '../data/portfolioData';
import styles from './Footer.module.css';

export default function Footer({ onNavigate }) {
  const handleLink = (e, path) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div 
            className={styles.logoWrapper}
            onClick={(e) => handleLink(e, '/')}
          >
            <Logo height={36} className={styles.logoImg} />
          </div>
          <p className={styles.contactInfo}>
            Los Angeles, CA<br/>
            hello@memoriesstudio.com<br/>
            +1 (555) 123-4567
          </p>
        </div>

        {/* Portfolio Archives */}
        <div>
          <h4 className={`text-label ${styles.heading}`}>Portfolios</h4>
          <div className={styles.linkList}>
            {categories.map((cat) => (
              <a 
                key={cat.id}
                href={`/portfolio/${cat.slug}`} 
                onClick={(e) => handleLink(e, `/portfolio/${cat.slug}`)}
                data-cursor="VIEW"
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className={`text-label ${styles.heading}`}>Social</h4>
          <div className={styles.linkList}>
            <a href="#" data-cursor="OPEN">Instagram</a>
            <a href="#" data-cursor="OPEN">Vimeo</a>
            <a href="#" data-cursor="OPEN">Twitter</a>
          </div>
        </div>

        <div>
          <h4 className={`text-label ${styles.heading}`}>Legal</h4>
          <div className={styles.legalList}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      <div className={`container ${styles.bottomBar}`}>
        <div className={styles.copy}>
          &copy; {new Date().getFullYear()} Memories Photo Studio.
        </div>
        <div className={`text-label ${styles.credit}`}>
          Candid Photography &amp; Cinema
        </div>
      </div>
    </footer>
  );
}
