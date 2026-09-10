import { Suspense, lazy, useState } from 'react'
import { LanguageProvider } from './i18n/LanguageContext'
import { ExperienceProvider } from './lib/ExperienceContext'
import StaticFallback from './components/3d/StaticFallback'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import Hero from './components/Hero'
import About from './components/About'
import Expertise from './components/Expertise'
import Projects from './components/Projects'
import EngineeringLab from './components/EngineeringLab'
import TechStack from './components/TechStack'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import CVSection from './components/CVSection'
import Contact from './components/Contact'
import Footer from './components/Footer'

// The three.js / @react-three/fiber / gsap scene is a large, non-critical
// chunk — split it out and load it after first paint so the page's text
// and layout are interactive immediately, even on a slow connection.
const AmbientScene = lazy(() => import('./components/3d/AmbientScene'))

function AppShell() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <Suspense fallback={<StaticFallback accent="amber" />}>
        <AmbientScene />
      </Suspense>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <EngineeringLab />
        <TechStack />
        <Experience />
        <Certifications />
        <CVSection />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <ExperienceProvider>
        <AppShell />
      </ExperienceProvider>
    </LanguageProvider>
  )
}
