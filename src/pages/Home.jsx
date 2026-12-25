import React from 'react'
import Nave from '../component/Nave'
import Hero from '../component/Hero'
import Work from '../component/Work'
import Service from '../component/Service'
import Project from '../component/Project'
import Why from '../component/Why'
import About from '../component/About'
import Stats from '../component/Stats'
import Testimonials from '../component/Testimonials'
import FinalCTA from '../component/FinalCTA'
import Footer from '../component/Footer'
function Home() {
  return (
    <>
    <Nave />
    <Hero />
    <Work/>
    <Service/>
    <Project/>
    <Why/>
    <About/>
    <Stats/>
    <Testimonials/>
    <FinalCTA/>
    <Footer/>
    </>
  )
}

export default Home