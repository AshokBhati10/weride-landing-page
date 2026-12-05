import { MdGroups, MdReportProblem } from 'react-icons/md';
import RoadToMap from './RoadToMap.jsx';
import Safety from './Safety.jsx';

export default function Capabilities() {
  return (
    <section id="safety" className="section" aria-labelledby="problem-heading">
      <div className="wrap">
        <div className="problem-grid">
          <div>
            <p className="eyebrow">Why WeRide</p>
            <h2 id="problem-heading">The group ride breaks at the first missed turn.</h2>
            <ul className="problem-list">
              <li>A rider falls behind and nobody knows where.</li>
              <li>Debris goes unreported until the next rider reaches it.</li>
              <li>An SOS can’t reach the crew through a dead zone.</li>
            </ul>
          </div>
          <RoadToMap />
        </div>
        <div className="pillar-grid">
          <article className="pillar">
            <MdGroups className="pillar-icon" aria-hidden="true" />
            <h3>See the crew</h3>
            <p>Follow rider positions on the live map and see when an update is stale.</p>
          </article>
          <article className="pillar">
            <MdReportProblem className="pillar-icon" aria-hidden="true" />
            <h3>Share the road</h3>
            <p>Report debris, potholes, and other hazards. Nearby reports can change the route and ETA.</p>
          </article>
          <Safety />
        </div>
      </div>
    </section>
  );
}
