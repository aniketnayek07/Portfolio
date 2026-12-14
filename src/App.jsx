import { MotionConfig } from 'framer-motion'
import TopMarquee from './components/TopMarquee'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Work from './components/Work'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-ink">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-paper px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <TopMarquee />
        <Navbar />
        <main id="main" className="relative z-10">
          <Hero />
          <Work />
          <Projects />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  )
}
