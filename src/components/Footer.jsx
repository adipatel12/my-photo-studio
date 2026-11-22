import Logo from './Logo';
import { categories } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const handleLink = (e, path) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <footer style={{ 
      background: 'var(--color-bg-alt)', 
      padding: '10vh 0 5vh 0', 
      position: 'relative', 
      zIndex: 10,
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem' }}>
        <div>
          <div 
            style={{ marginBottom: '1.8rem', cursor: 'pointer', display: 'inline-block' }}
            onClick={(e) => handleLink(e, '/')}
          >
            <Logo height={34} />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', lineHeight: '1.8' }}>
            Los Angeles, CA<br/>
            hello@memoriesstudio.com<br/>
            +1 (555) 123-4567
          </p>
        </div>

        {/* Portfolio Archives */}
        <div>
          <h4 className="text-label" style={{ marginBottom: '2rem' }}>Portfolios</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--color-text)', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>
            {categories.map((cat) => (
              <a 
                key={cat.id}
                href={`/portfolio/${cat.slug}`} 
                onClick={(e) => handleLink(e, `/portfolio/${cat.slug}`)}
                style={{ transition: 'color 0.3s' }} 
                data-cursor="VIEW"
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-label" style={{ marginBottom: '2rem' }}>Social</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--color-text)', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>
            <a href="#" style={{ transition: 'color 0.3s' }} data-cursor="OPEN">Instagram</a>
            <a href="#" style={{ transition: 'color 0.3s' }} data-cursor="OPEN">Vimeo</a>
            <a href="#" style={{ transition: 'color 0.3s' }} data-cursor="OPEN">Twitter</a>
          </div>
        </div>

        <div>
          <h4 className="text-label" style={{ marginBottom: '2rem' }}>Legal</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)', fontSize: '0.85rem' }}>
            <a href="#" style={{ transition: 'color 0.3s' }}>Privacy Policy</a>
            <a href="#" style={{ transition: 'color 0.3s' }}>Terms of Service</a>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: '8vh', paddingTop: '4vh', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', fontFamily: 'var(--font-sans)' }}>
          &copy; {new Date().getFullYear()} Memories Photography Studio.
        </div>
        <div className="text-label" style={{ fontSize: '0.65rem' }}>
          Site by Antigravity
        </div>
      </div>
    </footer>
  );
}
