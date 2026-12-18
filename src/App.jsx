import FAQ from './Component/FAQ'
import SEO from './Component/SEO'
import { lazy, Suspense, useEffect } from "react";
import './App.css'
import { Route, Routes } from 'react-router-dom'
import ScrollToTop from './Component/ScrollToTop'
import Navbar from './Component/Navbar'
import Lenis from "lenis";
import Footer from './Component/Footer';
import ScrollUI from './Component/ScrollUI';
// Lazy-load pages — three.js chunk only downloads when Contact is visited
const Home    = lazy(() => import('./Pages/Home'))
const About   = lazy(() => import('./Pages/About'))
const Contact = lazy(() => import('./Pages/Contact'))
const Project = lazy(() => import('./Pages/Project'))
const Games = lazy(() => import('./Pages/Games'))

function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
      <div className="relative bg-[#0a0a0f] min-h-screen">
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
              <Route path='/Games' element={<><Games /><FAQ page="games" /></>} />
              <Route path='/Contact' element={<> <Contact /><FAQ page="contact" /></>} />
              <Route path='/Project' element={<> <Project /><FAQ page="project" /></>} />
              <Route path="*" element={<section className="mx-auto max-w-4xl py-40 px-6 text-white">
                <SEO page="missing" />
                <h1 className="text-4xl font-bold">Page not found</h1>
                <p className="my-6">Check the address or browse my web development projects.</p>
                <a className="underline" href="/Project">View projects</a>
              </section>} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
