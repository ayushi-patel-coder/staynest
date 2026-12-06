
function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <h2 style={styles.logo}>StayNest<span>.</span></h2>
            <p style={styles.description}>
              Find a place you'll love to call home.
              Discover comfortable and reliable PGs
              and hostels with confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={styles.heading}>Quick Links</h3>
            <a href="#home" className="footer-link">Home</a>
            <a href="#explore" className="footer-link">Explore PGs</a>
            <a href="#how-it-works" className="footer-link">How It Works</a>
          </div>

          {/* For Owners */}
          <div>
            <h3 style={styles.heading}>For Property Owners</h3>
            <a href="#list-property" className="footer-link">List Your Property</a>
            <a href="#owner-login" className="footer-link">Owner Login</a>
            <a href="#contact" className="footer-link">Contact Us</a>
          </div>

          {/* Contact */}
          <div>
            <h3 style={styles.heading}>Get in Touch</h3>
            <p style={styles.contactText}>Lucknow, Uttar Pradesh, India</p>
            <p style={styles.contactText}>Find your next home with StayNest.</p>
          </div>
        </div>

        <div style={styles.bottom}>
          <p>© {new Date().getFullYear()} StayNest. All rights reserved.</p>
          <p>Made with care for better living.</p>
        </div>
      </div>

      <style>{`
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 45px;
          padding-bottom: 55px;
        }

        .footer-link {
          display: block;
          color: #c3cedb;
          text-decoration: none;
          font-size: 14px;
          margin-bottom: 15px;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: #ffffff;
        }

        @media (max-width: 800px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 35px;
          }
        }

        @media (max-width: 500px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
      `}</style>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#142b4a",
    color: "#ffffff",
    padding: "65px 24px 25px",
  },
  logo: {
    fontSize: "29px",
    fontWeight: "800",
    margin: "0 0 18px",
    letterSpacing: "-1px",
  },
  description: {
    color: "#c3cedb",
    fontSize: "14px",
    lineHeight: "1.9",
    maxWidth: "280px",
  },
  heading: {
    fontSize: "16px",
    margin: "5px 0 23px",
    fontWeight: "700",
  },
  contactText: {
    color: "#c3cedb",
    fontSize: "14px",
    lineHeight: "1.8",
  },
  bottom: {
    borderTop: "1px solid #344a65",
    paddingTop: "23px",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
    color: "#aebdce",
    fontSize: "13px",
  },
};

export default Footer;
