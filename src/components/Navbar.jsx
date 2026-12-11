import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Logo from './Logo';
import styles from './Navbar.module.css';

export default function Navbar({ currentPath = '/', onNavigate }) {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Lock body scroll & support Escape key when mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !navRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -20 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
          delay: 0.2,
          onComplete: () => {
            if (navRef.current) {
              gsap.set(navRef.current, { clearProps: 'transform' });
            }
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      // Don't auto-hide navbar while mobile menu is open
      if (isMobileMenuOpen) return;

      const currentScrollY = window.scrollY;

      // 1. Activate dark matte background when scrolled past top hero padding
      if (currentScrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // 2. Smart hide on scroll down, reveal on scroll up
      if (currentScrollY > 200) {
        if (currentScrollY > lastScrollY + 8) {
          setIsHidden(true);
        } else if (currentScrollY < lastScrollY - 8) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (e, targetHash) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      if (currentPath !== '/') {
        onNavigate('/' + targetHash);
      } else {
        const el = document.querySelector(targetHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const handleCategoryClick = (e, path) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(path);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate('/');
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const navClasses = [
    styles.nav,
    isScrolled || isMobileMenuOpen ? styles.navScrolled : '',
    isHidden && !isMobileMenuOpen ? styles.navHidden : ''
  ].filter(Boolean).join(' ');

  return (
    <>
      <nav ref={navRef} className={navClasses}>
        <div className={styles.logo}>
          <a href="/" onClick={handleLogoClick} aria-label="Memories Photo Studio Home">
            <Logo height={38} className={styles.logoImg} />
          </a>
        </div>

        {/* Desktop Links */}
        <ul className={styles.links}>
          <li><a href="#portfolio" onClick={(e) => handleLinkClick(e, '#portfolio')}>WORK</a></li>
          <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>SERVICES</a></li>
          <li><a href="#about" onClick={(e) => handleLinkClick(e, '#about')}>ABOUT</a></li>
          <li><a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>CONTACT</a></li>
        </ul>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className={`${styles.mobileMenuBtn} ${isMobileMenuOpen ? styles.mobileMenuBtnOpen : ''}`}
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div 
        id="mobile-navigation-drawer"
        className={`${styles.mobileOverlay} ${isMobileMenuOpen ? styles.mobileOverlayOpen : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className={styles.mobileDrawerContent}>
          <div className={styles.mobileNavGroup}>
            <span className={styles.mobileNavLabel}>Navigation</span>
            <ul className={styles.mobileLinks}>
              <li>
                <a href="#portfolio" onClick={(e) => handleLinkClick(e, '#portfolio')} tabIndex={isMobileMenuOpen ? 0 : -1}>
                  <span>Work</span>
                  <span className={styles.mobileArrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} tabIndex={isMobileMenuOpen ? 0 : -1}>
                  <span>Services</span>
                  <span className={styles.mobileArrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} tabIndex={isMobileMenuOpen ? 0 : -1}>
                  <span>About</span>
                  <span className={styles.mobileArrow} aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} tabIndex={isMobileMenuOpen ? 0 : -1}>
                  <span>Contact</span>
                  <span className={styles.mobileArrow} aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.mobileNavGroup}>
            <span className={styles.mobileNavLabel}>Collections</span>
            <div className={styles.mobileCategoryGrid}>
              <a href="/portfolio/wedding" onClick={(e) => handleCategoryClick(e, '/portfolio/wedding')} tabIndex={isMobileMenuOpen ? 0 : -1}>Wedding</a>
              <a href="/portfolio/baby-shower" onClick={(e) => handleCategoryClick(e, '/portfolio/baby-shower')} tabIndex={isMobileMenuOpen ? 0 : -1}>Baby Shower</a>
              <a href="/portfolio/commercial" onClick={(e) => handleCategoryClick(e, '/portfolio/commercial')} tabIndex={isMobileMenuOpen ? 0 : -1}>Commercial</a>
              <a href="/portfolio/pre-wedding" onClick={(e) => handleCategoryClick(e, '/portfolio/pre-wedding')} tabIndex={isMobileMenuOpen ? 0 : -1}>Pre-Wedding</a>
            </div>
          </div>

          <div className={styles.mobileFooterInfo}>
            <p className={styles.mobileStudioTitle}>Memories Photo Studio</p>
            <p className={styles.mobileStudioTagline}>Candid photography &amp; cinema</p>
          </div>
        </div>
      </div>
    </>
  );
}
