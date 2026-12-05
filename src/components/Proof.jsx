const rideFeatures = [
  ['Hazard-aware routes', 'Find another way when a hazard is reported'],
  ['Arrival estimates', 'See when your crew is expected to arrive'],
  ['Offline SOS', 'Keep an alert queued until signal returns'],
];

const facts = [
  ['Position checks', 'The tracking module uses an extended Kalman filter to compare GPS fixes with phone motion and flag implausible jumps.', 'Tracking module'],
  ['Hazards and offline sync', 'DBSCAN clusters nearby hazard reports. A CRDT queue and hybrid logical clock reconcile SOS events after a device reconnects.', 'Hazard and SOS module'],
  ['Hazard-weighted routing', 'A* weighs road segments by proximity to reported hazards and their severity. A new report can change the suggested route.', 'Routing server'],
  ['ETA prediction', 'LightGBM estimates travel time from route features. The routing server can fall back to a simpler estimate when the model is unavailable.', 'ETA server'],
];

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="WeRide ride features">
      <div className="wrap trust-grid">
        {rideFeatures.map(([value, label]) => (
          <div className="trust-item" key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}

export default function Proof() {
  return (
    <section id="proof" className="section" aria-labelledby="proof-heading">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">Technical credibility</p>
          <h2 id="proof-heading">How it actually works.</h2>
        </div>
        <div className="evidence-grid">
          {facts.map(([title, copy, label]) => (
            <article className="evidence-card" key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
              <p className="evidence-module">{label}</p>
            </article>
          ))}
        </div>
        <aside className="built-by" aria-labelledby="team-heading">
          <div>
            <h3 id="team-heading">Built for</h3>
            <p>Motorcycle crews who ride together, from weekend loops to longer trips.</p>
            <p>Keep the group in view, share road hazards, and stay connected when signal drops.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
