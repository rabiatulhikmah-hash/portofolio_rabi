import { useCallback, useEffect, useState } from 'react';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import CursorGlow from './components/CursorGlow/CursorGlow';
import Navbar from './components/Navbar/Navbar';
import BottomIndex from './components/BottomIndex/BottomIndex';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Certificates from './components/Certificates/Certificates';
import Contact from './components/Contact/Contact';

const VALID_PAGES = new Set(['home', 'about', 'certificates', 'contact']);

function parsePageFromHash() {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  return VALID_PAGES.has(raw) ? raw : 'home';
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(parsePageFromHash);

  const navigateTo = useCallback((targetPage, scrollTargetId = null) => {
    const nextPage = VALID_PAGES.has(targetPage) ? targetPage : 'home';
    const nextHash = nextPage === 'home' ? '#/' : `#/${nextPage}`;

    const applyUpdate = () => {
      setCurrentPage(nextPage);
      if (window.location.hash !== nextHash) {
        window.history.pushState({ page: nextPage }, '', nextHash);
      }
      if (!scrollTargetId) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    const afterTransition = () => {
      if (scrollTargetId) {
        requestAnimationFrame(() => {
          document
            .getElementById(scrollTargetId)
            ?.scrollIntoView({ behavior: 'smooth' });
        });
      } else if (nextPage !== 'home') {
        // Mandatory accessibility focus routing (modern-web-guidance: same-document-transitions)
        document.getElementById('page-heading')?.focus({ preventScroll: true });
      }
    };

    if (typeof document !== 'undefined' && document.startViewTransition) {
      const transition = document.startViewTransition(() => {
        applyUpdate();
      });
      transition.finished.finally(afterTransition);
    } else {
      applyUpdate();
      setTimeout(afterTransition, 30);
    }
  }, []);

  useEffect(() => {
    const handleHashOrPop = () => {
      const page = parsePageFromHash();
      setCurrentPage(page);
    };
    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);
    return () => {
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, []);

  return (
    <>
      <CursorGlow />
      {isLoading && <LoadingScreen onDone={() => setIsLoading(false)} />}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      <BottomIndex currentPage={currentPage} onNavigate={navigateTo} />

      <main>
        {currentPage === 'home' && (
          <>
            {/* 1. HERO */}
            <Hero onNavigate={navigateTo} />

            {/* 2. ABOUT (page) — Exhibition Teaser on Landing Page */}
            <About mode="preview" onNavigate={navigateTo} />

            {/* 3. SELECTED WORKS — Editorial Floating Plates & Gallery */}
            <Projects />

            {/* 4. CREDENTIALS & CERTIFICATIONS (page) — Exhibition Teaser */}
            <Certificates mode="preview" onNavigate={navigateTo} />

            {/* 5. TOOLKIT & TECHNOLOGIES (Bottom Showcase) */}
            <Skills />

            {/* Full Contact Section at the very bottom of the landing page */}
            <Contact mode="landing" onNavigate={navigateTo} />
          </>
        )}

        {currentPage === 'about' && (
          <About mode="page" onNavigate={navigateTo} />
        )}

        {currentPage === 'certificates' && (
          <Certificates mode="page" onNavigate={navigateTo} />
        )}

        {currentPage === 'contact' && (
          <Contact mode="page" onNavigate={navigateTo} />
        )}
      </main>
    </>
  );
}

export default App;
