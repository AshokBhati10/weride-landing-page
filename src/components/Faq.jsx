import { MdExpandMore } from 'react-icons/md';

const questions = [
  ['How do riders join a crew?', 'A crew organizer creates a crew and shares its invite code. Riders enter the code in WeRide to join and see the crew’s plans.'],
  ['What works if I lose my data connection?', 'WeRide can save an SOS or hazard report on the device and sync it after you reconnect. Live positions and notifications need a connection. The crew may see your last known position while you’re offline.'],
  ['Who can see my location?', 'During a live ride, your position is shared with the crew. The app’s privacy screen shows the sharing scope.'],
  ['Does the ride demo use my location?', 'The ride demo runs without an account or location permission.'],
  ['What does the route safety score mean?', 'It estimates exposure to reported hazards along the route. Conditions can change and unreported hazards may be present.'],
];

export default function Faq() {
  return (
    <section id="faq" className="section card-section" aria-labelledby="faq-heading">
      <div className="wrap faq-grid">
        <div className="section-intro"><p className="eyebrow">FAQ</p><h2 id="faq-heading">Before you head out.</h2></div>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details name="weride-faq" key={question}>
              <summary>{question}<MdExpandMore aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
