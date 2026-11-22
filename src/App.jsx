import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CategoryPortfolioPage from './components/CategoryPortfolioPage';
import './App.css';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  // Synchronize route on browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Central SPA navigation handler
  const navigate = (path) => {
    // Handle hash links when returning to home page (e.g. /#contact or /#portfolio)
    if (path.startsWith('/#')) {
      const hash = path.substring(1);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Check if current URL matches a dedicated category page
  const portfolioMatch = currentPath.match(/^\/portfolio\/([^/]+)/);
  const categorySlug = portfolioMatch ? portfolioMatch[1] : null;

  return (
    <>
      <CustomCursor />
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      {categorySlug ? (
        <main>
          <CategoryPortfolioPage categorySlug={categorySlug} onNavigate={navigate} />
        </main>
      ) : (
        <main>
          <Hero />
          <Portfolio onNavigate={navigate} />
          <Services />
          <About />
          <Contact />
        </main>
      )}

      <Footer onNavigate={navigate} />
      <WhatsAppButton />
    </>
  );
}

export default App;
