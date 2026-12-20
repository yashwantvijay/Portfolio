import type { ReactNode } from 'react';
interface Props { number: string; label: string; title: ReactNode; description: string; id: string }
export function SectionHeading({ number, label, title, description, id }: Props) { return <div className="section-heading"><div><span className="eyebrow">{number} / {label}</span><h2 id={id}>{title}</h2></div><p>{description}</p></div>; }
