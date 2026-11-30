import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronUp, Mail, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';

const sections = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact'],
];

export function Logo({ onClick } = {}) {
  return <a className="logo" href="#home" onClick={onClick} aria-label="Kaushal Khatri, home">KK<span>.</span></a>;
}

export function Socials({ email = true }) {
  return <div className="socials">
    <a href={profile.linkedin} target="_blank" rel="noreferrer"><span aria-hidden="true" className="social-mark">in</span>LinkedIn</a>
    <a href={profile.behance} target="_blank" rel="noreferrer"><span aria-hidden="true" className="social-mark">Bē</span>Behance</a>
    {email && <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={15} />Email</a>}
  </div>;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const elements = sections.map(([id]) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 16);
      const marker = Math.min(window.innerHeight * 0.32, 230);
      const visible = elements.findLast((element) => element.getBoundingClientRect().top <= marker);
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? 'contact' : visible?.id ?? 'home');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 761px)');
    const close = () => setOpen(false);
    const onKey = (event) => {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function followSection(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const hash = event.currentTarget.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    setOpen(false);
    if (location.hash !== hash) history.pushState(null, '', hash);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }

  const links = () => sections.map(([id, label]) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={followSection}>{label}</a>
  ));

  return <header className={`header${scrolled || open ? ' header-glass' : ''}`}>
    <div className="shell header-inner">
      <Logo onClick={followSection} />
      <nav className="desktop-nav" aria-label="Primary">{links()}</nav>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls={open ? 'mobile-nav' : undefined} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </div>
    <AnimatePresence initial={false}>
      {open && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile primary"
        initial={{ opacity: 0, y: reduce ? 0 : -9 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : -9 }} transition={{ duration: reduce ? 0 : 0.18 }}>
        {links()}
      </motion.nav>}
    </AnimatePresence>
  </header>;
}

export function Reveal({ children, className, delay = 0 }) {
  const reduce = useReducedMotion();
  return <motion.div className={className}
    initial={reduce ? false : { opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: reduce ? 0 : 0.52, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>;
}

export function SectionTitle({ label, id, children }) {
  return <div className="section-title"><p className="eyebrow">{label}</p><h2 id={id}>{children}</h2></div>;
}

export function Footer() {
  return <footer className="footer">
    <div className="shell footer-inner">
      <div className="footer-brand"><Logo /><div><strong>{profile.name}</strong><p>{profile.role}</p></div></div>
      <Socials />
      <a className="to-top" href="#home"><ChevronUp size={17} aria-hidden="true" /> Back to top</a>
    </div>
    <p className="shell copyright">© {new Date().getFullYear()} Kaushal Khatri</p>
  </footer>;
}
