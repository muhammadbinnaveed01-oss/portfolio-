import Studio from '../Component/Studio'
import React from 'react'
import Powerfull_line from '../Component/Powerfull_line'
import ParallaxGallery from '../Component/ParallaxGallery'
import ProjectGallery from '../Component/projects_hom_intro'
import Contact_cta from '../Component/Contact_cta'
import SEO from '../Component/SEO'
import HeroWrapper from '../Component/Herowraper'
import FAQ from '../Component/FAQ'

const Home = () => {
  return (
    <div className="relative">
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
