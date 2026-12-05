import Tabs from './Tabs.jsx';
import Device from './Device.jsx';

const stages = [
  { id: 'rollout', tab: 'Roll out', screen: 'meetup', alt: 'WeRide meetup roll call with rider check-ins', title: 'Get the crew ready.', copy: 'At the meetup, riders check in and review the route before departure.' },
  { id: 'hazard', tab: 'Hazard ahead', screen: 'hazard-alert', alt: 'WeRide warning a rider about a reported pothole ahead', title: 'Recalculate around the report.', copy: 'A pothole report can change the suggested route and arrival time. Check the road ahead before following the new route.' },
  { id: 'offline', tab: 'No signal', screen: 'sos-controls', alt: 'WeRide SOS settings with hold controls and the practice drill', title: 'Save the alert on the device.', copy: 'Trigger one SOS while offline. It stays queued until the device can sync. The crew can receive it once the connection returns.', readout: [['Queued before reconnect', '1 SOS']] },
  { id: 'arrive', tab: 'Arrival', screen: 'recap', alt: 'WeRide ride recap with a route replay and ride details', title: 'Close out the ride.', copy: 'Check arrivals, then revisit the route and ride details in the recap.' },
];

export default function Demo() {
  return (
    <section id="demo" className="section dark-section" aria-labelledby="demo-heading">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">Ride storyboard</p>
          <h2 id="demo-heading">When the ride changes.</h2>
          <p>See how a group ride unfolds, from the meetup to the final check-in.</p>
        </div>
        <Tabs prefix="demo" label="Choose a demo scenario" items={stages} className="demo-card">
          {(stage) => (
            <div className="demo-panel">
              <Device screen={stage.screen} alt={stage.alt} sizes="(max-width: 699px) 52vw, 205px" />
              <div className="demo-copy">
                <h3>{stage.title}</h3>
                <p>{stage.copy}</p>
                {stage.readout && (
                  <dl className="demo-readout">
                    {stage.readout.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                  </dl>
                )}
              </div>
            </div>
          )}
        </Tabs>
      </div>
    </section>
  );
}
