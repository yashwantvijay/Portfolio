import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { links } from '../data/portfolio';
const items = [['Work', '#work'], ['About', '#about'], ['Experience', '#experience'], ['Contact', '#contact']];
export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header" id="top"><div className="shell nav">
    <a className="wordmark" href="#top" aria-label="Yashwant V, home">Y<span>·</span>V</a>
    <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav id="main-nav" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{items.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>
    <a className="nav-contact" href={links.linkedin} target="_blank" rel="noopener noreferrer">Let's connect <ArrowUpRight size={17} /></a>
  </div></header>;
}
