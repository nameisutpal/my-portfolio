import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Creator } from './components/sections/Creator'
import { Contact } from './components/sections/Contact'
import { CurrentFocus } from './components/sections/CurrentFocus'
import { Hero } from './components/sections/Hero'
import { Journey } from './components/sections/Journey'
import { ProfileIntro } from './components/sections/ProfileIntro'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

/**
 * App.jsx — top-level layout: background effects, navbar, all sections, footer.
 * Each section lives in its own file under components/sections for easy edits.
 */
function App() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-zinc-950 text-zinc-100 antialiased">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {/* Soft gradient orbs for depth (purely decorative) */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 motion-safe:animate-fade-in"
        aria-hidden="true"
      >
        <div className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-purple-600/25 blur-[120px]" />
        <div className="absolute right-[-20%] top-1/3 h-[24rem] w-[24rem] rounded-full bg-violet-600/20 blur-[110px]" />
        <div className="absolute bottom-[-10%] left-1/3 h-[22rem] w-[22rem] rounded-full bg-fuchsia-700/15 blur-[100px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-zinc-950/80 to-zinc-950" />
      </div>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CurrentFocus />
        <ProfileIntro />
        <About />
        <Journey />
        <Skills />
        <Creator />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
