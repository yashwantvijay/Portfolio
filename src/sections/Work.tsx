import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/portfolio';
export function Work() { return <section className="work-section" id="work" aria-labelledby="work-title"><div className="shell section-pad"><SectionHeading number="01" label="SELECTED WORK" id="work-title" title={<>Work that speaks<br /><em>for itself.</em></>} description="From product features to crafted interfaces, a selection of things I've built and contributed to." /><div className="project-grid">{projects.map(project => <ProjectCard key={project.name} project={project} />)}</div></div></section>; }
