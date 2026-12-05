import { useEffect, useRef, useState } from 'react';
import { m, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { MdOutlineTurnRight, MdPause, MdPlayArrow, MdReplay } from 'react-icons/md';
import { asset } from '../variants.js';
import Device from './Device.jsx';

// The same path follows the centerline in the overhead plate and the Ember map.
const bend = 'M117 361 C147 327 175 302 234 288 C283 275 325 278 382 257 C435 238 469 204 470 157 C472 113 449 91 410 70 C373 50 344 43 344 0';
const terrain = [
  'M-36 197 C53 25 155 214 231 76 S343 111 463 -12',
  'M-40 285 C60 149 147 325 214 230 S346 218 376 165',
  'M301 359 C374 286 422 337 499 279 S547 278 670 199',
  'M474 -26 C483 74 547 87 568 136 S586 200 679 174',
];
const phases = ['On the road', 'Above the bend', 'Live-map preview'];
const runtime = 6600;
const roadHandoff = 0.35;
const soften = (value) => value * value * (3 - 2 * value);

export default function RoadToMap() {
  const progress = useMotionValue(0);
  const stage = useRef(null);
  const road = useRef(null);
  const aerial = useRef(null);
  const line = useRef(null);
  const lineLength = useRef(0);
  const marker = useRef(null);
  const assets = useRef(null);
  const playback = useRef(0);
  const inView = useInView(stage, { amount: 0.55 });
  const near = useInView(stage, { margin: '120px 0px', once: true });
  const preference = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted && preference;
  const loadArtwork = near && !reduced;
  const [loaded, setLoaded] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);
  const [chapter, setChapter] = useState(0);
  const lastChapter = useRef(0);

  const ground = useTransform(progress, [roadHandoff, 0.43], [1, 0], { ease: soften });
  const air = useTransform(progress, [0.18, roadHandoff, 0.53, 0.75], [0, 1, 1, 0], { ease: soften });
  const map = useTransform(progress, [0.45, 0.73], [0, 1], { ease: soften });
  const vehicle = useTransform(progress, [0.30, 0.53, 0.94], [0.08, 0.49, 0.95]);
  const route = useTransform(() => {
    const time = progress.get();
    const reveal = soften(Math.min(1, Math.max(0, (time - 0.30) / 0.10)));
    const ahead = 0.05 * soften(Math.max(0, (time - 0.87) / 0.13));
    return vehicle.get() * reveal + ahead;
  });
  const planeScale = useTransform(progress, [0.60, 0.99], [1, 0.48], { ease: soften });
  const planeMask = useTransform(progress, [0, 0.65, 0.99], ['inset(0% 0% 0% 0% round 0px)', 'inset(0% 0% 0% 0% round 0px)', 'inset(0% 24.8% 0% 30% round 5px)'], { ease: soften });
  const planeX = useTransform(progress, [0.58, 0.99], ['0%', '-1.25%'], { ease: soften });
  const planeY = useTransform(progress, [0.58, 0.99], ['0%', '-1.5%'], { ease: soften });
  const phone = useTransform(progress, [0, 0.80, 0.99], [0, 0, 1], { ease: soften });
  const scrim = useTransform(progress, [0, 0.48, 0.70, 0.99], [0, 0, 0.78, 1], { ease: soften });
  const markerOpacity = useTransform(progress, [0.35, 0.47], [0, 1], { ease: soften });

  useMotionValueEvent(progress, 'change', (value) => {
    const phase = value >= 0.75 ? 2 : value >= roadHandoff ? 1 : 0;
    if (phase !== lastChapter.current) {
      lastChapter.current = phase;
      setChapter(phase);
    }
    if (!line.current || !marker.current) return;
    lineLength.current ||= line.current.getTotalLength();
    const distance = vehicle.get() * lineLength.current;
    const point = line.current.getPointAtLength(distance);
    const ahead = line.current.getPointAtLength(distance + 4);
    const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI + 90;
    marker.current.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
  });

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!loadArtwork || assets.current) return;
    assets.current = aerial.current.decode();
    assets.current.then(() => setLoaded(true), () => setUnavailable(true));
  }, [loadArtwork]);

  useEffect(() => {
    if (!loaded || !inView || !playing || finished || reduced) return;
    const from = progress.get();
    const video = road.current;
    let cancelled = false;
    let began;
    function start() {
      if (cancelled) return;
      began = performance.now();
      playback.current = requestAnimationFrame(tick);
    }

    function tick(now) {
      const value = Math.min(1, from + (now - began) / runtime);
      progress.set(value);
      if (value >= roadHandoff && !video.paused) video.pause();
      if (value < 1) playback.current = requestAnimationFrame(tick);
      else {
        setFinished(true);
        setPlaying(false);
      }
    }
    if (from < roadHandoff && !video.ended) video.play().then(start, start);
    else start();
    return () => {
      cancelled = true;
      cancelAnimationFrame(playback.current);
      video.pause();
    };
  }, [loaded, inView, playing, finished, progress, reduced]);

  function switchView() {
    if (reduced) {
      progress.set(chapter === 2 ? 0 : 1);
      return;
    }
    if (finished) {
      if (road.current.readyState) road.current.currentTime = 0;
      progress.set(0);
      setFinished(false);
      setPlaying(true);
      return;
    }
    if (playing) cancelAnimationFrame(playback.current);
    setPlaying(!playing);
  }

  const action = reduced ? (chapter === 2 ? 'Show road' : 'Show map') : finished ? 'Replay' : playing ? 'Pause' : 'Play';
  const Icon = finished && !reduced ? MdReplay : playing && !reduced ? MdPause : MdPlayArrow;

  return (
    <figure className="road-cinema" aria-labelledby="road-cinema-title">
      <div className="road-cinema-stage" ref={stage} aria-hidden="true">
        <img className="road-cinema-photo" src={asset('western-ghats.webp')} alt="" width="1200" height="675" loading="lazy" decoding="async" />
        <m.video ref={road} className="road-cinema-photo" src={loadArtwork ? asset('road-cinema-ride.mp4') : undefined}
          poster={asset('western-ghats.webp')} muted playsInline preload={loadArtwork ? 'auto' : 'none'}
          style={{ opacity: ground }} hidden={!loaded} />
        <m.div className="road-cinema-scrim" style={{ opacity: scrim }} />
        <m.div className="road-cinema-phone" style={{ opacity: phone }}>
          {(near || chapter === 2) && <Device screen="live-map" alt="" sizes="(max-width: 699px) 23vw, 150px" />}
          <div className="road-cinema-phone-screen" />
          <div className="road-cinema-phone-guide"><MdOutlineTurnRight /><div><strong>Follow the bend</strong><span>Ghat road</span></div></div>
          <div className="road-cinema-phone-readout">Crew route</div>
        </m.div>
        <m.div className="road-cinema-plane" style={{ scale: planeScale, clipPath: planeMask, x: planeX, y: planeY }}>
          <m.img ref={aerial} className="road-cinema-photo" src={loadArtwork ? asset('ghats-aerial.webp') : undefined}
            alt="" width="960" height="540" decoding="async" style={{ opacity: air }} />
          <m.svg className="road-cinema-map" viewBox="0 0 640 360" style={{ opacity: map }} focusable="false">
            <g className="cinema-map-contours">
              {terrain.flatMap((path, group) => Array.from({ length: 6 }, (_, index) => (
                <path key={`${group}-${index}`} d={path} transform={`translate(${index * (group % 2 ? 9 : -8)} ${index * 14})`} />
              )))}
            </g>
            <path className="cinema-map-road" d={bend} />
            <text x="391" y="216">GHAT ROAD</text>
          </m.svg>
          <svg className="road-cinema-line" viewBox="0 0 640 360" focusable="false">
            <path d={bend} ref={line} fill="none" stroke="none" />
            <m.path className="cinema-route-line" d={bend} style={{ pathLength: route }} />
            <m.g ref={marker} style={{ opacity: markerOpacity }}>
              <circle r="12" className="cinema-route-marker" />
              <path d="M0 -5 L5 5 L0 3 L-5 5 Z" className="cinema-route-arrow" />
            </m.g>
          </svg>
        </m.div>
        <span className="road-cinema-chapter">{phases[chapter]}</span>
      </div>
      <figcaption>
        <div>
          <strong id="road-cinema-title">From the road to the map</strong>
          <p>See the ride from the road, then trace the bend into the live map.</p>
        </div>
        <button className="road-cinema-control" type="button" onClick={switchView} disabled={unavailable} aria-label={`${action} road-to-map preview`}>
          <Icon aria-hidden="true" /> {action}
        </button>
      </figcaption>
    </figure>
  );
}
