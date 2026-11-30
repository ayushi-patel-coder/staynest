
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* Left content */}
        <div className="hero-content">

          <span className="hero-tag">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Find a place
            <br />
            you'll love to
            <br />
            <span>call home.</span>
          </h1>

          <p className="hero-description">
            Discover verified PGs and hostels that match
            your lifestyle, comfort and budget.
            Your perfect stay is closer than you think.
          </p>

          {/* Search form */}
          <form className="hero-search">

            <div className="search-field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                placeholder="Enter your city"
              />
            </div>

            <div className="search-field">
              <label htmlFor="budget">Monthly budget</label>
              <select id="budget" defaultValue="">
                <option value="" disabled>Select budget</option>
                <option value="5000">Under ₹5,000</option>
                <option value="10000">₹5,000 – ₹10,000</option>
                <option value="15000">₹10,000 – ₹15,000</option>
                <option value="20000">Above ₹15,000</option>
              </select>
            </div>

            <div className="search-field">
              <label htmlFor="type">Stay type</label>
              <select id="type" defaultValue="">
                <option value="" disabled>Select type</option>
                <option value="pg">PG</option>
                <option value="hostel">Hostel</option>
              </select>
            </div>

            <button type="button" className="hero-search-btn">
              Search PGs
            </button>

          </form>

          <p className="hero-note">
            Find your space. Feel at home.
          </p>

        </div>

        {/* Right image */}
        <div className="hero-image-wrapper">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&auto=format&fit=crop&q=85"
            alt="Bright and elegant modern living room"
          />

          <div className="image-caption">
            <span>Find your comfort</span>
            <strong>Your next home awaits.</strong>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
