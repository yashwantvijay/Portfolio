import React from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, ExternalLink, Code2, Smartphone, Layers3 } from 'lucide-react';
import './styles.css';

const github = 'https://github.com/yashwantvijay';
const linkedin = 'https://www.linkedin.com/in/yashwant-vijay-8ba9a61bb/';
const projects = [
  {
    number: '01',
    name: 'The Ark',
    category: 'PRODUCTION PRODUCT / WEB + MOBILE',
    description: 'Developed and refined real product features across web and mobile, including the Groups module, Posts enhancements, and reusable UI flows.',
    stack: ['React', 'React Native', 'Node.js', 'REST APIs'],
    highlight: 'Feature ownership',
    icon: Layers3,
    className: 'project-ark',
    href: '',
  },
  {
    number: '02',
    name: 'PurpleMerit',
    category: 'FRONTEND ENGINEERING / BOOKING EXPERIENCE',
    description: 'Implemented a responsive, design-led booking experience with reusable components, test coverage, and deployment.',
    stack: ['React', 'TypeScript', 'UI engineering'],
    highlight: 'Design to code',
    icon: Code2,
    className: 'project-purple',
    href: 'https://purplemerit-assignment-xi.vercel.app/',
  },
  {
    number: '03',
    name: 'Portfolio',
    category: 'PERSONAL PRODUCT / ENGINEERING',
    description: 'A focused home for selected projects, professional experience, and the thinking behind my work.',
    stack: ['React', 'TypeScript', 'Vite'],
    highlight: 'Built with intention',
    icon: Smartphone,
    className: 'project-portfolio',
    href: github + '/Portfolio',
  },
];

const capabilities = [
  { title: 'Frontend engineering', body: 'Accessible, responsive interfaces and component-driven product development.', skills: 'React · TypeScript · JavaScript · CSS' },
  { title: 'Mobile experiences', body: 'Cross-platform features, navigation, state, and API-driven mobile workflows.', skills: 'React Native · Redux · REST APIs' },
  { title: 'Backend integration', body: 'Reliable request flows, data validation, and service integration.', skills: 'Node.js · Express · Axios' },
];

function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="shell nav">
          <a href="#top" className="wordmark" aria-label="Yashwant, home">Y<span className="accent">.</span>V</a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a>
          </nav>
          <a className="nav-contact" href={linkedin} target="_blank" rel="noopener noreferrer">Let's connect <ArrowUpRight size={16}/></a>
        </div>
      </header>

      <main id="main">
        <section className="hero shell" id="top">
          <div className="hero-kicker"><span className="status-dot"/> SOFTWARE ENGINEER <span className="kicker-separator">/</span> INDIA</div>
          <h1>Engineering digital<br/><span>experiences that</span><br/>make an impact<span className="accent">.</span></h1>
          <div className="hero-bottom">
            <p>I’m <strong>Yashwant V</strong> — a software engineer building thoughtful web and mobile products with React, React Native, and Node.js.</p>
            <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight size={29}/></a>
          </div>
          <div className="hero-meta"><span>BASED IN COIMBATORE, INDIA</span><span>SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span></div>
        </section>

        <section className="work-section" id="work">
          <div className="shell section-pad">
            <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Work that speaks<br/><em>for itself.</em></h2></div><p>From production features to carefully crafted interfaces — a selection of things I’ve built and contributed to.</p></div>
            <div className="project-list">{projects.map((project) => {
              const Icon = project.icon;
              return <article className="project" key={project.name}>
                <div className={'project-visual ' + project.className} aria-hidden="true">
                  <div className="visual-grid" />
                  <span className="visual-label">{project.category}</span>
                  <div className="visual-mark"><Icon size={47} strokeWidth={1.3}/><span>{project.name}</span></div>
                  <span className="visual-index">{project.number} / 03</span>
                </div>
                <div className="project-copy">
                  <div className="project-heading"><span className="eyebrow">{project.number} — {project.category}</span><h3>{project.name}</h3></div>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-footer"><span>{project.highlight}</span>{project.href ? <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={'View '+project.name}><ArrowUpRight size={24}/></a> : <span className="private-note">Production work · details on request</span>}</div>
                </div>
              </article>;
            })}</div>
          </div>
        </section>

        <section className="about-section shell section-pad" id="about">
          <div className="section-heading"><div><span className="eyebrow">02 / WHAT I DO</span><h2>Built on curiosity.<br/><em>Driven by craft.</em></h2></div><p>I care about the details that make software useful: clear flows, dependable behavior, maintainable code, and experiences people enjoy using.</p></div>
          <div className="capabilities">{capabilities.map((item,i) => <article className="capability" key={item.title}><span className="eyebrow">0{i+1}</span><h3>{item.title}</h3><p>{item.body}</p><div className="capability-skills">{item.skills}</div></article>)}</div>
        </section>

        <section className="experience-section" id="experience"><div className="shell section-pad">
          <div className="section-heading"><div><span className="eyebrow">03 / JOURNEY</span><h2>Experience &amp;<br/><em>perspective.</em></h2></div><p>Hands-on experience working across frontend, mobile, APIs and feature delivery in collaborative engineering teams.</p></div>
          <div className="experience-item"><div><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><h3>Software Engineer</h3><span className="experience-company">Justo Global</span></div><div><p>Contributed to product development across React, React Native and Node.js. Worked on feature delivery, bug fixes, API integration, and web/mobile UI improvements.</p><div className="project-tags"><span>Product development</span><span>Web + Mobile</span><span>Team collaboration</span></div></div></div>
        </div></section>

        <section className="contact-section shell section-pad" id="contact">
          <span className="eyebrow">04 / LET'S CONNECT</span>
          <h2>Have something<br/><em>interesting in mind?</em></h2>
          <p>Open to meaningful software engineering opportunities, collaboration, and conversations about building better products.</p>
          <a className="contact-cta" href={linkedin} target="_blank" rel="noopener noreferrer">Let's talk <ArrowUpRight size={28}/></a>
          <div className="contact-links"><a href={github} target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ExternalLink size={13}/></a><a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ExternalLink size={13}/></a><span><MapPin size={18}/> Coimbatore, India</span></div>
        </section>
      </main>
      <footer className="site-footer"><div className="shell"><span>© {new Date().getFullYear()} Yashwant V</span><span>Designed &amp; built with care.</span><a href="#top">Back to top <ArrowRight size={15}/></a></div></footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
