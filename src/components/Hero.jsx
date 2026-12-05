import { useEffect, useRef, useState } from 'react';
import { MdArrowForward, MdSmartphone, MdVolumeOff, MdVolumeUp } from 'react-icons/md';
import { androidApk } from '../content.js';
import { asset } from '../variants.js';

export default function Hero() {
  const rideVideo = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = rideVideo.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window)) return;

    let waitingForAnchor = !['', '#top', '#main', '#hero'].includes(window.location.hash);
    let inView = false;

    function syncPlayback() {
      if (!inView || reducedMotion.matches || navigator.connection?.saveData) {
        if (!video.paused) video.pause();
      } else if (video.paused) {
        video.play().catch(() => {});
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.intersectionRatio >= 0.35;
      if (!visible) waitingForAnchor = false;
      inView = visible && !waitingForAnchor;
      syncPlayback();
    }, { threshold: 0.35 });
    observer.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
    };
  }, []);

  function toggleSound() {
    const video = rideVideo.current;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  const soundLabel = muted ? 'Unmute ride video' : 'Mute ride video';

  return (
    <section id="hero" className="hero dark-section" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <video
          ref={rideVideo}
          className="hero-video"
          poster={asset('bike-ride-poster.webp')}
          preload="none"
          muted
          loop
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src={asset('bike-ride-loop.mp4')} type="video/mp4" />
        </video>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-label">Motorcycle group rides</p>
          <h1 id="hero-heading">Ride together. <em>Everyone home.</em></h1>
          <p className="hero-description">Live crew map, hazard-aware routing, and an SOS that queues when signal drops.</p>
          <div className="actions">
            <a className="button button-primary" href="#demo">Try the demo <MdArrowForward aria-hidden="true" /></a>
            <a className="button button-secondary" href="#experience">How it works</a>
            <a className="text-link" href="#download">{androidApk ? 'Get the Android beta' : 'Android beta status'}</a>
          </div>
          <p className="hero-status"><MdSmartphone aria-hidden="true" /> Android beta <span aria-hidden="true">·</span> Offline SOS queue</p>
        </div>
      </div>
      {playing && (
        <button className="hero-video-button" type="button" aria-label={soundLabel} title={soundLabel} onClick={toggleSound}>
          {muted ? <MdVolumeOff aria-hidden="true" /> : <MdVolumeUp aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}
