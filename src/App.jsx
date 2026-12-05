import { LazyMotion, m, useTransform } from 'framer-motion';
import Navbar, { MobileCta } from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Capabilities from './components/Capabilities.jsx';
import Experience from './components/Experience.jsx';
import Demo from './components/Demo.jsx';
import Proof, { TrustStrip } from './components/Proof.jsx';
import Faq from './components/Faq.jsx';
import Closing from './components/Closing.jsx';
import Footer from './components/Footer.jsx';
import useScrollProgress from './hooks/useScrollProgress.js';

const loadMotionFeatures = () => import('./motionFeatures.js').then((module) => module.default);

export default function App() {
  const progress = useScrollProgress();
  const scaleX = useTransform(progress, [0, 100], [0, 1]);

  return (
    <LazyMotion features={loadMotionFeatures}>
      <a className="skip" href="#main">Skip to content</a>
      <m.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <TrustStrip />
        <Capabilities />
        <Experience />
        <Demo />
        <Proof />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <MobileCta />
    </LazyMotion>
  );
}
