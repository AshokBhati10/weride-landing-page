import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

function TowBike() {
  return (
    <div className="demo-tow" aria-hidden="true">
      <svg viewBox="0 0 110 48" fill="none" focusable="false">
        <path className="demo-tow-line" d="M0 35h25l11-10" />
        <path className="demo-tow-ground" d="M22 46h82" />
        <g className="demo-tow-wheel">
          <circle cx="42" cy="35" r="8" />
          <path d="M42 29v12m-6-6h12" />
        </g>
        <g className="demo-tow-wheel">
          <circle cx="93" cy="35" r="8" />
          <path d="M93 29v12m-6-6h12" />
        </g>
        <path className="demo-tow-frame" d="m42 35 13-14 13 14H42m26 0 14-16 11 16-9-20h-7m-39 9h17" />
        <path className="demo-tow-fairing" d="M38 21h20l8-6 11 2 6 6-10 5H59l-5-4H38z" />
        <path className="demo-tow-rider" d="m71 10 7 2 5 6-4 2-5-5-6 3 2 6-8 9h-6l8-10-7-6 3-5z" />
        <path className="demo-tow-rider" d="M69 8a6 6 0 1 1 11-3l3 5h-8z" />
        <path className="demo-tow-visor" d="M76 6h5" />
        <path className="demo-tow-lamp" d="M88 21h4" />
      </svg>
    </div>
  );
}

export default function Tabs({ prefix, label, items, className, children }) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(0);
  const [presented, setPresented] = useState(0);
  const [ride, setRide] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const tabs = useRef([]);
  const panels = useRef([]);
  const request = useRef(0);
  const swipeStart = useRef(null);
  const reduced = useReducedMotion();
  const visible = reduced ? active : presented;

  useEffect(() => {
    if (reduced) {
      setRide(null);
      setPresented(active);
    } else if (!ride && ready === active && presented !== active) {
      setRide({ destination: active, direction: Math.sign(active - presented) });
    }
  }, [active, presented, ready, reduced, ride]);

  function finishRide(event) {
    if (event.target !== event.currentTarget || event.animationName !== 'demo-panel-arrive') return;
    setPresented(ride.destination);
    setRide(null);
  }

  function select(index) {
    if (index === active) return;
    setActive(index);
    setAnnouncement(items[index].tab);
    const token = ++request.current;
    const images = panels.current[index]?.querySelectorAll('img');

    if (reduced || index === visible || !images?.length) {
      setReady(index);
      if (reduced) setPresented(index);
      return;
    }

    // Keep the current panel visible while the requested screenshot loads.
    setReady(null);
    Promise.allSettled([...images].map((image) => {
      if (!image.complete) image.loading = 'eager';
      return image.decode();
    })).then(() => {
      if (token === request.current) setReady(index);
    });
  }

  function move(event, index) {
    const last = items.length - 1;
    const nextIndex = index === last ? 0 : index + 1;
    const previousIndex = index === 0 ? last : index - 1;
    const steps = { ArrowRight: nextIndex, ArrowLeft: previousIndex, Home: 0, End: last };
    if (prefix === 'journey') Object.assign(steps, { ArrowDown: nextIndex, ArrowUp: previousIndex });
    if (!(event.key in steps)) return;
    event.preventDefault();
    const next = steps[event.key];
    select(next);
    tabs.current[next].focus({ preventScroll: true });
  }

  function startSwipe(event) {
    if (prefix !== 'demo' || event.pointerType !== 'touch' || !window.matchMedia('(max-width: 699px)').matches) return;
    swipeStart.current = event.isPrimary
      ? { id: event.pointerId, x: event.clientX, y: event.clientY }
      : null;
  }

  function finishSwipe(event) {
    const start = swipeStart.current;
    if (start?.id !== event.pointerId) return;
    swipeStart.current = null;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.25) return;

    const next = active - Math.sign(dx);
    if (next >= 0 && next < items.length) select(next);
  }

  function cancelSwipe(event) {
    if (swipeStart.current?.id === event.pointerId) swipeStart.current = null;
  }

  return (
    <div className={className}>
      <div className="tab-list" role="tablist" aria-label={label}>
        {items.map(({ id, tab, summary }, index) => (
          <button
            key={id} ref={(node) => { tabs.current[index] = node; }}
            type="button" role="tab" id={`${prefix}-tab-${id}`} aria-controls={`${prefix}-panel-${id}`}
            aria-selected={index === active} tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)} onKeyDown={(event) => move(event, index)}
          >
            <strong>{tab}</strong>
            {summary && <span>{summary}</span>}
          </button>
        ))}
      </div>
      <div className="tab-panels" data-ride={ride && !reduced ? (ride.direction > 0 ? 'forward' : 'reverse') : undefined}
        onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={cancelSwipe}>
        {items.map((item, index) => {
          const showing = index === visible;
          const arriving = ride?.destination === index && !reduced;

          return (
            <div
              key={item.id} className="tab-panel" role="tabpanel" id={`${prefix}-panel-${item.id}`}
              ref={(node) => { panels.current[index] = node; }} data-showing={showing ? '' : undefined}
              data-arriving={arriving ? '' : undefined}
              aria-labelledby={`${prefix}-tab-${item.id}`} aria-hidden={showing ? undefined : true}
              inert={showing ? undefined : ''} tabIndex={showing ? 0 : -1}
              onAnimationEnd={arriving ? finishRide : undefined}
            >
              {children(item)}
              {arriving && <TowBike />}
            </div>
          );
        })}
      </div>
      <p className="sr-only" role="status">{announcement}</p>
    </div>
  );
}
