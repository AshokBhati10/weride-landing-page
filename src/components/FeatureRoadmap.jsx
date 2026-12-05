import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { MdNorth, MdOutlineTurnRight } from 'react-icons/md';
import { roads, routeTo, stops } from '../featureRoads.js';
import { easeOut } from '../variants.js';
import Device from './Device.jsx';

const relief = [
  'M-49 159 C62 -21 192 219 293 58 S410 68 501 19 S714 15 829 -104',
  'M-56 432 C71 176 181 523 289 381 S391 473 532 388 S705 353 840 490',
  'M-70 257 C58 74 156 335 232 160 S375 121 489 54 S623 104 855 18',
  'M-64 554 C52 377 177 574 277 474 S406 507 511 443 S691 514 842 411',
];
const contours = relief.flatMap((path, group) => (
  Array.from({ length: 7 }, (_, index) => ({ path, x: (group % 2 ? 6 : -7) * index, y: 13 * index }))
));

function drawSegment(node, length, start, end) {
  const leading = Math.min(start, end);
  node.setAttribute('stroke-dasharray', `0 ${leading} ${Math.abs(end - start)} ${length + 1}`);
}

export default function FeatureRoadmap() {
  const [current, setCurrent] = useState(0);
  const [target, setTarget] = useState(null);
  const reduced = useReducedMotion();
  const base = useRef([]);
  const planned = useRef([]);
  const driven = useRef([]);
  const motor = useRef(null);
  const detail = useRef([]);
  const frame = useRef(0);
  const position = useRef({ stop: 0 });
  const heading = useRef(-28);
  const lastClock = useRef(0);
  const sizes = useRef(null);
  const requested = useRef(null);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function showVehicle(x, y, angle) {
    motor.current.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`);
  }

  function go(index) {
    if (requested.current === index || (requested.current === null && current === index)) return;
    cancelAnimationFrame(frame.current);
    requested.current = index;
    const screenshot = detail.current[index]?.querySelector('img');
    if (screenshot) {
      screenshot.loading = 'eager';
      screenshot.decode().catch(() => {});
    }
    sizes.current ??= base.current.map((path) => path.getTotalLength());
    const lengths = sizes.current;
    const route = routeTo(position.current, index, lengths);

    roads.forEach((_, edge) => {
      drawSegment(planned.current[edge], lengths[edge], 0, 0);
      drawSegment(driven.current[edge], lengths[edge], 0, 0);
    });
    route.legs.forEach(({ edge, start, end }) => drawSegment(planned.current[edge], lengths[edge], start, end));

    function arrive() {
      position.current = { stop: index };
      requested.current = null;
      setCurrent(index);
      setTarget(null);
    }

    if (reduced || route.cost < 0.1) {
      route.legs.forEach(({ edge, start, end }) => drawSegment(driven.current[edge], lengths[edge], start, end));
      showVehicle(stops[index].x, stops[index].y, heading.current);
      arrive();
      return;
    }

    setTarget(index);
    const duration = Math.min(1650, 630 + route.cost * 1.25);
    const began = performance.now();
    lastClock.current = began;
    let covered = 0;
    let step = 0;

    function ride(now) {
      const time = Math.min((now - began) / duration, 1);
      const eased = time * time * (3 - 2 * time);
      const distance = eased * route.cost;
      let leg = route.legs[step];
      let span = Math.abs(leg.end - leg.start);

      while (step < route.legs.length - 1 && distance >= covered + span) {
        drawSegment(driven.current[leg.edge], lengths[leg.edge], leg.start, leg.end);
        covered += span;
        leg = route.legs[++step];
        span = Math.abs(leg.end - leg.start);
      }

      const direction = Math.sign(leg.end - leg.start);
      const offset = leg.start + direction * Math.min(span, Math.max(0, distance - covered));
      const path = base.current[leg.edge];
      const point = path.getPointAtLength(offset);
      const back = path.getPointAtLength(offset - 7 * direction);
      const front = path.getPointAtLength(offset + 7 * direction);
      const angle = Math.atan2(front.y - back.y, front.x - back.x) * 180 / Math.PI;
      const difference = (((angle - heading.current + 180) % 360 + 360) % 360) - 180;
      heading.current += difference * (1 - Math.exp(-(now - lastClock.current) / 42));
      lastClock.current = now;
      position.current = { edge: leg.edge, offset };
      showVehicle(point.x, point.y, heading.current);
      drawSegment(driven.current[leg.edge], lengths[leg.edge], leg.start, offset);

      if (time === 1) arrive();
      else frame.current = requestAnimationFrame(ride);
    }
    frame.current = requestAnimationFrame(ride);
  }

  return (
    <div className="feature-roadmap">
      <div className="feature-map-card">
        <div className="feature-map-top">
          <span><MdOutlineTurnRight aria-hidden="true" /> Feature route</span>
          <span>{stops.length} stops</span>
        </div>
        <div className="feature-map" role="group" aria-label="Choose a feature destination">
          <svg viewBox="0 0 800 500" className="feature-map-art" aria-hidden="true" focusable="false">
            <g className="feature-contours">
              {contours.map(({ path, x, y }, index) => <path key={index} d={path} transform={`translate(${x} ${y})`} />)}
            </g>
            <path className="feature-water" d="M794 218 C725 250 761 315 662 360 S573 388 544 450 S497 501 437 519" />
            {roads.map(({ path }, edge) => (
              <g key={path}>
                <path className="feature-road-rim" d={path} />
                <path className="feature-road-base" d={path} ref={(node) => { base.current[edge] = node; }} />
                <path className="feature-road-center" d={path} />
                <path className="feature-road-plan" d={path} strokeDasharray="0 1000" ref={(node) => { planned.current[edge] = node; }} />
                <path className="feature-road-driven" d={path} strokeDasharray="0 1000" ref={(node) => { driven.current[edge] = node; }} />
              </g>
            ))}
            <g className="feature-bike" ref={motor} transform="translate(94 385) rotate(-28)">
              <circle r="23" className="feature-bike-halo" />
              <rect x="-17" y="-4" width="9" height="8" rx="3" />
              <rect x="9" y="-4" width="9" height="8" rx="3" />
              <path d="M-11 0 H13 M6-8V8 M-9-5V5" />
              <ellipse cx="-2" cy="0" rx="7" ry="5" />
            </g>
          </svg>
          <div className="feature-compass" aria-hidden="true"><MdNorth /> N</div>
          {stops.map((stop, index) => (
            <button
              className="feature-pin" key={stop.id} type="button"
              style={{ left: `${stop.x / 8}%`, top: `${stop.y / 5}%` }}
              aria-pressed={current === index} aria-controls={`feature-${stop.id}`}
              data-target={target === index ? '' : undefined}
              onClick={() => go(index)}
            >
              <span className="feature-pin-letter">{stop.pin}</span>
              <span className="feature-pin-label">{stop.name}</span>
            </button>
          ))}
        </div>
        <div className="feature-map-foot">
          <span className="feature-map-key"><i aria-hidden="true" /> Route traveled</span>
          <p role="status">{target === null ? `At ${stops[current].pin} · ${stops[current].name}` : `Riding to ${stops[target].pin} · ${stops[target].name}`}</p>
        </div>
      </div>
      <div className="feature-details">
        {stops.map((stop, index) => (
          <m.article
            key={stop.id} id={`feature-${stop.id}`} className="feature-detail"
            ref={(node) => { detail.current[index] = node; }}
            aria-hidden={index !== current ? true : undefined}
            initial={false}
            animate={{ opacity: index === current ? 1 : 0, y: index === current ? 0 : 12 }}
            transition={{ duration: reduced ? 0 : 0.38, ease: easeOut }}
          >
            <div className="feature-detail-copy">
              <p className="eyebrow">Stop {stop.pin} · {stop.name}</p>
              <h3>{stop.title}</h3>
              <p>{stop.copy}</p>
              <ul>{stop.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <Device screen={stop.screen} alt={stop.alt} sizes="(max-width: 342px) 62vw, (max-width: 699px) 212px, 145px" />
          </m.article>
        ))}
      </div>
    </div>
  );
}
