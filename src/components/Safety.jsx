import { MdOutlineHealthAndSafety } from 'react-icons/md';

export default function Safety() {
  return (
    <article className="pillar">
      <MdOutlineHealthAndSafety className="pillar-icon" aria-hidden="true" />
      <h3>Survive the dead zone</h3>
      <p>Trigger an SOS with a deliberate hold. If data drops, WeRide saves the alert locally and syncs it when a connection returns.</p>
    </article>
  );
}
