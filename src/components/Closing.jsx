import { MdDownload } from 'react-icons/md';
import { androidApk } from '../content.js';

export default function Closing() {
  return (
    <section id="download" className="section closing" aria-labelledby="download-heading">
      <div className="wrap closing-grid">
        <div>
          <p className="eyebrow">Availability</p>
          <h2 id="download-heading">Take it for a ride.</h2>
          <p>{androidApk ? 'Android beta available.' : 'Android beta — download pending.'} <span className="availability-divider" aria-hidden="true">·</span> iOS — in progress.</p>
        </div>
        <div className="closing-actions">
          {androidApk
            ? <a className="button button-dark" href={androidApk}>Download Android APK <MdDownload aria-hidden="true" /></a>
            : <a className="button button-dark" href="#demo">Try the demo</a>}
        </div>
      </div>
    </section>
  );
}
