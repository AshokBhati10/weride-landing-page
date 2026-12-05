import FeatureRoadmap from './FeatureRoadmap.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section card-section" aria-labelledby="experience-heading">
      <div className="wrap">
        <div className="section-intro">
          <p className="eyebrow">Product tour</p>
          <h2 id="experience-heading">Take the feature route.</h2>
          <p>Choose any stop. Follow the motorcycle there to see how that part of WeRide works.</p>
        </div>
        <FeatureRoadmap />
      </div>
    </section>
  );
}
