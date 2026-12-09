import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Work from './sections/Work'
import Projects from './sections/Projects'
import Capabilities from './sections/Capabilities'
import About from './sections/About'
import Contact from './sections/Contact'
import { useReveal } from './hooks/useReveal'

function App() {
  useReveal()

  // The browser's own jump-to-#hash runs before React renders the sections, so redo it once mounted.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-text focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Work />
        <Projects />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
