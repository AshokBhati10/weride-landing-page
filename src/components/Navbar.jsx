import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { MdClose, MdMenu } from 'react-icons/md';
import { androidApk } from '../content.js';
import { asset, easeOut } from '../variants.js';

const links = [['#safety', 'Safety'], ['#experience', 'How it works'], ['#demo', 'Demo'], ['#faq', 'FAQ']];

function useActiveSection() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const ids = ['hero', ...links.map(([href]) => href.slice(1)), 'proof', 'download'];
    const sections = ids.map((id) => document.getElementById(id)).sort((a, b) => a.offsetTop - b.offsetTop);
    let frame = 0;
    function update() {
      const line = window.innerHeight * 0.28;
      const section = sections.findLast((entry) => entry.getBoundingClientRect().top <= line);
      setActive(section ? `#${section.id}` : null);
    }
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return active;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const trigger = useRef(null);
  const drawer = useRef(null);
  const closeButton = useRef(null);
  const reduced = useReducedMotion();
  const active = useActiveSection();

  useEffect(() => {
    function getScrollPosition() {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      return Math.max(0, Math.min(window.scrollY, maxScroll));
    }

    let previousPosition = getScrollPosition();
    function updateVisibility() {
      const position = getScrollPosition();
      if (position !== previousPosition) {
        setVisible(position > 0 && position < previousPosition);
        previousPosition = position;
      }
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  function hideDrawer() {
    drawer.current.close();
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    closeButton.current.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 700px)');
    const onResize = (event) => { if (event.matches) hideDrawer(); };
    window.addEventListener('hashchange', hideDrawer);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('hashchange', hideDrawer);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  function followLink(event) {
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    hideDrawer();
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  function keepFocus(event) {
    if (event.key !== 'Tab') return;
    const last = drawer.current.querySelector('a:last-child');
    if (event.shiftKey && document.activeElement === closeButton.current) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      closeButton.current.focus();
    }
  }

  return (
    <>
      <header className="site-header" hidden={!visible}>
        <div className="wrap nav-row">
          <a className="brand nav-brand" href="#top" aria-label="WeRide home">
            <img src={asset('weride-logo.webp')} width="28" height="28" alt="" />
            WeRide
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            {links.map(([href, label]) => <a href={href} key={href} aria-current={active === href ? 'location' : undefined}>{label}</a>)}
          </nav>
          <a className="button nav-cta" href="#demo" aria-label="Try the demo">
            <span className="nav-cta-wide">Try the demo</span><span className="nav-cta-short">Demo</span>
          </a>
          <button className="icon-button menu-trigger" type="button" ref={trigger} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => { drawer.current.showModal(); setOpen(true); }}>
            <MdMenu aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog id="mobile-menu" ref={drawer} aria-label="Navigation menu" onKeyDown={keepFocus}
        onCancel={(event) => { event.preventDefault(); hideDrawer(); trigger.current.focus(); }}>
        {open && (
          <m.div className="drawer-content wrap" initial={reduced ? false : { y: -12, opacity: 0.6 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.24, ease: easeOut }}>
            <button ref={closeButton} type="button" className="icon-button" aria-label="Close menu" onClick={() => { hideDrawer(); trigger.current.focus(); }}><MdClose aria-hidden="true" /></button>
            <nav aria-label="Mobile navigation">
              {links.map(([href, label]) => <a key={href} href={href} onClick={followLink} aria-current={active === href ? 'location' : undefined}>{label}</a>)}
              <a href="#download" onClick={followLink}>Availability</a>
            </nav>
          </m.div>
        )}
      </dialog>
    </>
  );
}

export function MobileCta() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById('hero');
    const closing = document.getElementById('download');
    function update() {
      setVisible(hero.getBoundingClientRect().bottom <= 64 && closing.getBoundingClientRect().top >= window.innerHeight);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <aside className="mobile-cta" aria-label="Android beta" hidden={!visible}>
      <a className="button button-primary" href="#download">{androidApk ? 'Get the Android beta' : 'Android beta status'}</a>
    </aside>
  );
}
