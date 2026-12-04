import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'
import StickyMobileBar from './components/StickyMobileBar'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sectionIds = ['home', 'services', 'gallery', 'reviews', 'contact']
    const sectionElements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        root: null,
        rootMargin: '-30% 0px -40% 0px',
        threshold: 0,
      }
    )

    sectionElements.forEach((el) => observer.observe(el))

    return () => {
      sectionElements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <div className="site-canvas">
      {/* Sticky Charcoal Minimal Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Single-Page Sections */}
      <main id="main-content">
        <Hero />
        <Services />
        <Gallery />
        <Reviews />
        <Contact />
      </main>

      {/* Charcoal Footer */}
      <Footer />

      {/* Sticky Mobile Call & WhatsApp Bar */}
      <StickyMobileBar />
    </div>
  )
}
