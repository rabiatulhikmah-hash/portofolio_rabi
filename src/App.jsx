import { useCallback, useEffect, useState } from 'react';
import { PAGE_SEO } from './data/seo';
import { applyPageSeo } from './utils/seo';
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

const VALID_PAGES = new Set(['home', 'about', 'certificates']);

function parsePageFromLocation() {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash;
  if (rawHash.startsWith('#/')) {
    const hashPage = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
    if (VALID_PAGES.has(hashPage)) return hashPage;
  }
  const cleanPath = window.location.pathname
    .replace(/\.html$/i, '')
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase();
  return cleanPath && VALID_PAGES.has(cleanPath) ? cleanPath : 'home';
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(parsePageFromLocation);

  const navigateTo = useCallback(
    (targetPage, scrollTargetId = null) => {
      const resolvedTarget = targetPage === 'contact' ? 'home' : targetPage;
      const resolvedScrollId =
        targetPage === 'contact' ? scrollTargetId || 'contact' : scrollTargetId;
      const nextPage = VALID_PAGES.has(resolvedTarget) ? resolvedTarget : 'home';
      const basePath = PAGE_SEO[nextPage]?.path || '/';
      const nextUrl = resolvedScrollId ? `${basePath}#${resolvedScrollId}` : basePath;

      if (resolvedScrollId && currentPage === nextPage) {
        const currentFullUrl = `${window.location.pathname}${window.location.hash}`;
        if (currentFullUrl !== nextUrl) {
          window.history.pushState({ page: nextPage }, '', nextUrl);
        }
        document
          .getElementById(resolvedScrollId)
          ?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const applyUpdate = () => {
        setCurrentPage(nextPage);
        const currentFullUrl = `${window.location.pathname}${window.location.hash}`;
        if (currentFullUrl !== nextUrl) {
          window.history.pushState({ page: nextPage }, '', nextUrl);
        }
        if (!resolvedScrollId) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      };

      const afterTransition = () => {
        if (resolvedScrollId) {
          requestAnimationFrame(() => {
            document
              .getElementById(resolvedScrollId)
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
    },
    [currentPage],
  );

  useEffect(() => {
    let scrollRaf;
    const cleanPath = window.location.pathname
      .replace(/\.html$/i, '')
      .replace(/^\/+|\/+$/g, '')
      .toLowerCase();
    const rawHash = window.location.hash;

    if (cleanPath === 'contact' || rawHash === '#/contact' || rawHash === '#contact') {
      window.history.replaceState({ page: 'home' }, '', '/#contact');
      scrollRaf = requestAnimationFrame(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      });
    } else if (rawHash.startsWith('#/')) {
      const hashPage = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
      if (VALID_PAGES.has(hashPage)) {
        window.history.replaceState(
          { page: hashPage },
          '',
          PAGE_SEO[hashPage]?.path || '/',
        );
      }
    }

    const handlePopOrHash = () => {
      setCurrentPage(parsePageFromLocation());
    };
    window.addEventListener('popstate', handlePopOrHash);
    window.addEventListener('hashchange', handlePopOrHash);
    return () => {
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('popstate', handlePopOrHash);
      window.removeEventListener('hashchange', handlePopOrHash);
    };
  }, []);

  useEffect(() => {
    applyPageSeo(currentPage);
  }, [currentPage]);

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
      </main>
    </>
  );
}

export default App;
