import { useEffect } from 'react'
import {
  Navbar, Hero, About, Skills, Experience, Project, Achievements, Education, Contact, Footer,
} from './components/Sections.jsx'

export default function App() {
  // Fade sections in as they scroll into view.
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Project />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
