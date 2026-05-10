import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Process from './sections/Process'
import WhyUs from './sections/WhyUs'
import Training from './sections/Training'
import Contact from './sections/Contact'

export default function App() {
  // Global scroll reveal
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible')
      })
    }, { threshold: 0.08 })

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el))

    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <WhyUs />
        <Training />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
