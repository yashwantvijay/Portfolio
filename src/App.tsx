import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { Work } from './sections/Work';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
export default function App() { return <><a href="#main" className="skip-link">Skip to content</a><Header /><main id="main"><Hero /><Work /><About /><Experience /><Contact /></main><Footer /></>; }
