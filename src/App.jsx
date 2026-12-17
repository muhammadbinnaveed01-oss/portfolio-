import FAQ from './Component/FAQ'
import SEO from './Component/SEO'
import { lazy, Suspense, useEffect, useState } from "react";
import './App.css'
import { Route, Routes } from 'react-router-dom'
import ScrollToTop from './Component/ScrollToTop'
import Navbar from './Component/Navbar'
import Lenis from "lenis";
import Footer from './Component/Footer';
import ScrollUI from './Component/ScrollUI';
import GlobalPreloader from './Component/GlobalPreloader';
import { usePreloader } from './hooks/usePreloader';

// Lazy-load pages — three.js chunk only downloads when Contact is visited
const Home    = lazy(() => import('./Pages/Home'))
const About   = lazy(() => import('./Pages/About'))
const Contact = lazy(() => import('./Pages/Contact'))
const Project = lazy(() => import('./Pages/Project'))

// This effect runs only once the initial route has hydrated inside Suspense.
function RouteReady({ onReady }) {
  useEffect(() => { onReady(true); }, [onReady]);
  return null;
}

function App() {
  const { progress, done: assetsReady } = usePreloader();
  const [routeReady, setRouteReady] = useState(false);
  const done = assetsReady && routeReady;

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      smoothTouch: false,
    });

    window.__lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <>
      {/* Global preloader — blocks UI until all critical assets are ready */}
      <GlobalPreloader progress={routeReady ? progress : Math.min(95, progress)} visible={!done} />

      {/* Main site — rendered behind preloader, opacity-0 so WebGL initializes correctly */}
      <div
        className="relative bg-[#0a0a0f] min-h-screen"
        style={{
          opacity: done ? 1 : 0,
          pointerEvents: done ? "auto" : "none",
          transition: done ? "opacity 0.4s ease" : "none",
        }}
      >
        <ScrollToTop />
        <header>
          <a
            href="#main-content"
            className="skip-nav"
            onClick={(e) => {
              const main = document.getElementById("main-content");
              if (!main) return;
              e.preventDefault();
              main.focus({ preventScroll: true });
              main.scrollIntoView();
            }}
          >
            Skip to main content
          </a>
          <Navbar />
        </header>
        <ScrollUI />
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center text-white">
              Loading experience...
            </div>
          }>
            <Routes>
              <Route path='/'        element={<Home />} />
              <Route path='/About'   element={<> <About /><FAQ page="about" /></>} />
              <Route path='/Contact' element={<> <Contact /><FAQ page="contact" /></>} />
              <Route path='/Project' element={<> <Project /><FAQ page="project" /></>} />
              <Route path="*" element={<section className="mx-auto max-w-4xl py-40 px-6 text-white">
                <SEO page="missing" />
                <h1 className="text-4xl font-bold">Page not found</h1>
                <p className="my-6">Check the address or browse my web development projects.</p>
                <a className="underline" href="/Project">View projects</a>
              </section>} />
            </Routes>
            <RouteReady onReady={setRouteReady} />
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
