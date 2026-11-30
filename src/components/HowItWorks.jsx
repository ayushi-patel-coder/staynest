
import "../styles/HowItWorks.css";

const steps = [
  {
    number: "01",
    icon: "⌕",
    title: "Discover",
    description:
      "Explore PGs and hostels based on your preferred location, budget and lifestyle.",
  },
  {
    number: "02",
    icon: "▤",
    title: "Compare",
    description:
      "Compare rent, facilities, ratings and property details before making a decision.",
  },
  {
    number: "03",
    icon: "✓",
    title: "Choose Confidently",
    description:
      "Find suitable accommodation and connect directly with property owners.",
  },
];

function HowItWorks() {
  return (
    <section className="how-section">
      <div className="how-container">
        <div className="how-heading">
          <span className="section-tag">SIMPLE PROCESS</span>
          <h2>Finding your next home is easy.</h2>
          <p>
            Three simple steps to discover a place that feels right.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>
              <div className="step-top">
                <span className="step-icon">{step.icon}</span>
                <span className="step-number">{step.number}</span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
