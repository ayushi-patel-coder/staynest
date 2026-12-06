
const benefits = [
  {
    icon: "🛡️",
    title: "Verified Listings",
    description:
      "Explore accommodation listings that have been reviewed and approved by our platform.",
  },
  {
    icon: "⚖️",
    title: "Easy Comparison",
    description:
      "Compare rent, facilities, locations and ratings to find accommodation that suits you.",
  },
  {
    icon: "⭐",
    title: "Transparent Ratings",
    description:
      "Make informed decisions with clear numerical ratings from previous occupants.",
  },
  {
    icon: "🤝",
    title: "Direct Owner Connection",
    description:
      "Connect directly with property owners to ask questions and enquire about availability.",
  },
];

function WhyChooseUs() {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.heading}>
          <span style={styles.tag}>THE STAYNEST ADVANTAGE</span>
          <h2 style={styles.title}>
            A smarter way to find your next home.
          </h2>
          <p style={styles.subtitle}>
            Finding accommodation should feel simple, transparent and
            stress-free. We're here to make that happen.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={benefit.title}>
              <div style={styles.icon}>{benefit.icon}</div>

              <span style={styles.number}>
                0{index + 1}
              </span>

              <h3 style={styles.cardTitle}>
                {benefit.title}
              </h3>

              <p style={styles.description}>
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .benefit-card {
          position: relative;
          background: white;
          border: 1px solid #e5eaf0;
          border-radius: 16px;
          padding: 32px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .benefit-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 35px rgba(20, 43, 74, 0.08);
        }

        @media (max-width: 650px) {
          .benefits-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

const styles = {
  section: {
    padding: "90px 24px",
    background: "#ffffff",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  heading: {
    textAlign: "center",
    maxWidth: "700px",
    margin: "0 auto 50px",
  },
  tag: {
    color: "#b18d55",
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "2px",
  },
  title: {
    color: "#142b4a",
    fontSize: "clamp(28px, 4vw, 40px)",
    margin: "14px 0",
  },
  subtitle: {
    color: "#526174",
    lineHeight: "1.8",
    fontSize: "15px",
  },
  icon: {
    fontSize: "30px",
    marginBottom: "22px",
  },
  number: {
    position: "absolute",
    top: "34px",
    right: "32px",
    color: "#b5bfca",
    fontSize: "13px",
    fontWeight: "700",
  },
  cardTitle: {
    color: "#142b4a",
    fontSize: "20px",
    marginBottom: "12px",
  },
  description: {
    color: "#526174",
    fontSize: "14px",
    lineHeight: "1.8",
  },
};

export default WhyChooseUs;
