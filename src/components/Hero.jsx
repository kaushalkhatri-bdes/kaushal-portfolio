import { motion, useReducedMotion } from 'framer-motion';
import { Download, MapPin, Mouse, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Socials } from './Layout';

const rise = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  return <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
    <div className="shell hero-inner">
      <motion.div className="hero-copy" initial={reduce ? false : 'hidden'} animate="shown" variants={{ shown: { transition: { staggerChildren: 0.095 } } }}>
        <motion.p className="eyebrow hero-eyebrow" variants={rise}><span aria-hidden="true"></span>Hello, I'm Kaushal Khatri</motion.p>
        <motion.h1 id="hero-title" variants={rise}>Designing<br className="hero-break" /> Digital Experiences <em>That Make a Difference.</em></motion.h1>
        <motion.p className="hero-summary" variants={rise}>UX/UI Designer passionate about crafting meaningful, intuitive and visually engaging experiences.</motion.p>
        <motion.p className="hero-location" variants={rise}><MapPin size={16} aria-hidden="true" />Based in Udaipur, India.</motion.p>
        <motion.div className="hero-actions" variants={rise}>
          <a className="button button-primary" href="#projects">Explore My Work</a>
          <a className="button button-secondary" href="#contact">Let's Connect</a>
          <a className="button button-secondary" href={profile.resume} download>
            <Download size={17} aria-hidden="true" /> Download Resume
          </a>
        </motion.div>
        <motion.div variants={rise}><Socials /></motion.div>
      </motion.div>
      <motion.div className="hero-art" aria-hidden="true" initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduce ? 0 : 0.9 }}>
        <div className="art-orbit"></div>
        <div className="art-orbit art-orbit-inner"></div>
        <img src="/hero-art.webp" srcSet="/hero-art-small.webp 540w, /hero-art.webp 1000w" sizes="(max-width: 760px) 92vw, 55vw" alt="" width="1000" height="1000" fetchPriority="high" />
        <Sparkles className="art-spark" strokeWidth={1.25} />
        <span className="art-point"></span>
      </motion.div>
    </div>
  </section>;
}
