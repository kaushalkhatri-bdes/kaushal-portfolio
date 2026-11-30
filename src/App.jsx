import { MotionConfig } from 'framer-motion';
import { Navbar, Footer } from './components/Layout';
import Hero from './components/Hero';
import { About, Skills, Projects, Journey } from './components/Content';
import Contact from './components/Contact';

export default function App() {
  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
    </main>
    <Footer />
  </MotionConfig>;
}
