import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Logo from './Logo';
import styles from './Navbar.module.css';

export default function Navbar({ currentPath = '/', onNavigate }) {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo(navRef.current, 
      { opacity: 0, y: -20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        ease: 'power3.out', 
        delay: 0.3,
        onComplete: () => {
          if (navRef.current) {
            gsap.set(navRef.current, { clearProps: 'transform' });
          }
        }
      }
    );

    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Activate dark frosted glass background when scrolled past top hero padding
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
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, targetHash) => {
    e.preventDefault();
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

  const handleLogoClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/');
    }
  };

  const navClasses = [
    styles.nav,
    isScrolled ? styles.navScrolled : '',
    isHidden ? styles.navHidden : ''
  ].filter(Boolean).join(' ');

  return (
    <nav ref={navRef} className={navClasses}>
      <div className={styles.logo}>
        <a href="/" onClick={handleLogoClick} aria-label="Memories Photo Studio Home">
          <Logo height={38} className={styles.logoImg} />
        </a>
      </div>
      <ul className={styles.links}>
        <li><a href="#portfolio" onClick={(e) => handleLinkClick(e, '#portfolio')}>WORK</a></li>
        <li><a href="#services" onClick={(e) => handleLinkClick(e, '#services')}>SERVICES</a></li>
        <li><a href="#about" onClick={(e) => handleLinkClick(e, '#about')}>ABOUT</a></li>
        <li><a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>CONTACT</a></li>
      </ul>
    </nav>
  );
}
