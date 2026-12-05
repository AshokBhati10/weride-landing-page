import { asset } from '../variants.js';

export default function Footer() {
  return (
    <footer className="footer dark-section">
      <div className="wrap">
        <div className="footer-row">
          <a className="brand" href="#top" aria-label="WeRide home"><img src={asset('weride-logo.webp')} width="26" height="26" alt="" />WeRide</a>
          <nav aria-label="Footer navigation">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#top">Back to top</a>
          </nav>
        </div>
        <div className="footer-notices">
          <section id="privacy" aria-labelledby="privacy-heading">
            <h2 id="privacy-heading">Privacy</h2>
            <p>This site does not request your location. The mobile app uses location during a live ride to show your position to your crew and uses it for SOS alerts.</p>
          </section>
          <section id="terms" aria-labelledby="terms-heading">
            <h2 id="terms-heading">Terms of use</h2>
            <p>Follow road rules and make your own decisions about conditions. An offline SOS can wait for connectivity. In an emergency, contact local emergency services when you can.</p>
          </section>
        </div>
      </div>
    </footer>
  );
}
