
import "../styles/FeaturedPGs.css";

const properties = [
  {
    id: 1,
    name: "The Urban Nest",
    location: "Gomti Nagar, Lucknow",
    price: 8500,
    rating: 4.8,
    type: "Girls PG",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
  },
  {
    id: 2,
    name: "Comfort Living",
    location: "Hazratganj, Lucknow",
    price: 10000,
    rating: 4.7,
    type: "Boys Hostel",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
  },
  {
    id: 3,
    name: "The Cozy Corner",
    location: "Indira Nagar, Lucknow",
    price: 7500,
    rating: 4.6,
    type: "Girls PG",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
  },
];

function FeaturedPGs() {
  return (
    <section className="featured-section">
      <div className="featured-container">

        <div className="featured-heading">
          <div>
            <p className="section-tag">EXPLORE STAYS</p>
            <h2>Featured PGs & Hostels</h2>
            <p>Discover comfortable spaces for your next chapter.</p>
          </div>
        </div>

        <div className="property-grid">
          {properties.map((property) => (
            <div className="property-card" key={property.id}>

              <div className="property-image-wrapper">
                <img
                  src={property.image}
                  alt={property.name}
                  className="property-image"
                />
                <span className="property-type">{property.type}</span>
              </div>

              <div className="property-details">
                <h3>{property.name}</h3>

                <p className="property-location">
                  {property.location}
                </p>

                <div className="property-bottom">
                  <div>
                    <strong>₹{property.price.toLocaleString("en-IN")}</strong>
                    <span>/ month</span>
                  </div>

                  <span className="property-rating">
                    ★ {property.rating}
                  </span>
                </div>

                <button className="property-button" type="button">
                  View Details
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedPGs;
