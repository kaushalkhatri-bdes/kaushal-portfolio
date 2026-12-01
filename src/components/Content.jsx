import { BookOpen, BriefcaseBusiness, GraduationCap, ImageIcon, MapPin } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { Reveal, SectionTitle } from './Layout';

const skills = [
  { name: 'Figma', short: 'figma', detail: 'Interface design & prototyping' },
  { name: 'Canva', short: 'canva', detail: 'Visual content' },
  { name: 'Framer', short: 'framer', detail: 'Web design & motion' },
  { name: 'Adobe Photoshop', short: 'ps', detail: 'Image editing' },
  { name: 'Adobe Illustrator', short: 'ai', detail: 'Vector illustration' },
];

function ToolMark({ tool }) {
  if (tool === 'figma') return <span className="tool-mark figma" aria-hidden="true"><i /><i /><i /><i /><i /></span>;
  if (tool === 'framer') return <span className="tool-mark framer" aria-hidden="true"><i /></span>;
  const letters = { canva: 'C', ps: 'Ps', ai: 'Ai' };
  return <span className={`tool-mark ${tool}`} aria-hidden="true">{letters[tool]}</span>;
}

export function About() {
  return <section id="about" className="shell section about" aria-labelledby="about-title" tabIndex={-1}>
    <Reveal className="portrait">
      {profile.portrait
        ? <img src={profile.portrait} alt="Kaushal Khatri" loading="lazy" width="560" height="580" />
        : <><div className="portrait-mark" aria-hidden="true">KK<span>.</span></div><p><ImageIcon size={15} aria-hidden="true" /> Portrait placeholder</p></>}
    </Reveal>
    <Reveal className="about-copy" delay={0.1}>
      <SectionTitle label="About" id="about-title">A Little About Me</SectionTitle>
      <p className="body-copy">{profile.about}</p>
      <div className="fact-grid">
        <div><MapPin aria-hidden="true" /><span>Location<strong>{profile.location}</strong></span></div>
        <div><GraduationCap aria-hidden="true" /><span>Education<strong>{profile.degree} · {profile.academicYear}</strong></span></div>
      </div>
    </Reveal>
  </section>;
}

export function Skills() {
  return <section id="skills" className="section section-band" aria-labelledby="skills-title" tabIndex={-1}>
    <div className="shell">
      <Reveal><SectionTitle label="Skills & tools" id="skills-title">My Creative Toolkit</SectionTitle></Reveal>
      <div className="skills-grid">
        {skills.map(({ name, short, detail }, index) => <Reveal key={name} delay={index * 0.055} className="skill-wrap">
          <article className="skill-card"><ToolMark tool={short} /><div><h3>{name}</h3><p>{detail}</p></div></article>
        </Reveal>)}
      </div>
    </div>
  </section>;
}

function ProjectPreview({ project }) {
  return <div className={`project-preview preview-${project.theme}`}>
    {project.image
      ? <>
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          width={project.imageWidth}
          height={project.imageHeight}
        />
        <div className="project-preview-title" aria-hidden="true"><span>{project.title}</span></div>
      </>
      : <><div className="preview-art" aria-hidden="true"><i /><i /><i /><span>{project.title}</span></div><span className="placeholder-label"><ImageIcon size={14} aria-hidden="true" /> Preview placeholder</span></>}
  </div>;
}

export function Projects() {
  return <section id="projects" className="shell section" aria-labelledby="projects-title" tabIndex={-1}>
    <Reveal><SectionTitle label="Selected projects" id="projects-title">Things I've Designed</SectionTitle></Reveal>
    <div className="projects-grid">
      {projects.map((project, index) => <Reveal key={project.title} delay={(index % 2) * 0.105}>
        <article className="project-card">
          <ProjectPreview project={project} />
          <div className="project-info">
            <p className="project-category">{project.category || 'Category pending'}</p>
            <h3>{project.title}</h3>
            <p>{project.description || 'Project description coming soon.'}</p>
            {project.tools.length > 0 && <ul className="project-tools" aria-label="Tools used">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>}
            {project.caseStudy && <a className="case-link" href={project.caseStudy}>View Case Study</a>}
          </div>
        </article>
      </Reveal>)}
    </div>
  </section>;
}

export function Journey() {
  return <section id="experience" className="section section-band" aria-labelledby="experience-title" tabIndex={-1}>
    <div className="shell journey-grid">
      <Reveal>
        <SectionTitle label="Experience" id="experience-title">Experience &amp; Journey</SectionTitle>
        <div className="timeline">
          <BriefcaseBusiness aria-hidden="true" />
          <div><h3>Reitzz Clothing</h3><p className="journey-role">Social Media Design Intern</p><p>Worked on creating engaging social media posts and visual content for the brand.</p></div>
        </div>
      </Reveal>
      
      <Reveal delay={0.1}>
        <section id="education" aria-labelledby="education-title">
          <SectionTitle label="Education" id="education-title">My Education</SectionTitle>
          <div className="education-card">
            <BookOpen aria-hidden="true" />
            <div><h3>{profile.degree}</h3><p>{profile.university}</p><p>Currently pursuing {profile.academicYear}</p><p className="journey-role">Expected graduation · {profile.graduation}</p></div>
          </div>
        </section>
      </Reveal>
      <Reveal>
        <div className="timeline">
          <BriefcaseBusiness aria-hidden="true" />
          <div><h3>Nasa Space Hackathon</h3><p className="journey-role">NASA Space Apps Challenge Participant
</p><p>Participated in a NASA-affiliated global hackathon focused on innovation, teamwork, and technology-driven solutions inspired by real-world space and Earth challenges.</p></div>
        </div>
      </Reveal>
      
    </div>
  </section>;
}
