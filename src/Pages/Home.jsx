import Studio from '../Component/Studio'
import React, { useEffect, useRef } from 'react'
import Powerfull_line from '../Component/Powerfull_line'
import ParallaxGallery from '../Component/ParallaxGallery'
import ProjectGallery from '../Component/projects_hom_intro'
import Contact_cta from '../Component/Contact_cta'
import SEO from '../Component/SEO'
import HeroWrapper from '../Component/Herowraper'
import FAQ from '../Component/FAQ'

const Home = () => {
  const home = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle("motion-away", !entry.isIntersecting);
      }
    }, { rootMargin: "100px" });
    home.current.querySelectorAll(".ticker,.system,.botScene,.scrollCue").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={home} className="relative">
      <SEO page="home" />
      <HeroWrapper/>
      
      <div className="bg-black z-10 relative">
        <Powerfull_line/>
        <ParallaxGallery/>
        <Studio/>
        <ProjectGallery/>
        <Contact_cta/>
        <FAQ/>
      </div>
     
     
      
    </div>
  )
}

export default Home
