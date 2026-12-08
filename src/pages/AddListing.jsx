
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function AddListing() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    rent: "",
    securityDeposit: "",
    genderPreference: "any",
    facilities: "",
    address: "",
    city: "",
    photos: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // SUBMIT PG LISTING
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.rent ||
      !formData.genderPreference ||
      !formData.address.trim() ||
      !formData.city.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(formData.rent) <= 0) {
      setError("Monthly rent must be greater than zero.");
      return;
    }

    if (Number(formData.securityDeposit || 0) < 0) {
      setError("Security deposit cannot be negative.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in as an owner first.");
      }

      const facilitiesArray = formData.facilities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      const photosArray = formData.photos
        .split(/\n|,/)
        .map((item) => item.trim())
        .filter(Boolean);

      const listingData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        rent: Number(formData.rent),
        securityDeposit: Number(formData.securityDeposit || 0),
        genderPreference: formData.genderPreference,
        facilities: facilitiesArray,
        address: formData.address.trim(),
        city: formData.city.trim(),
        photos: photosArray
      };

      const response = await fetch(
        "http://localhost:5000/api/pgs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(listingData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to create PG listing."
        );
      }

      alert("PG listing created successfully!");

      navigate("/owner/dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #D9E0E8",
    borderRadius: "8px",
    fontSize: "15px",
    marginTop: "7px",
    outlineColor: "#142B4A"
  };

  const labelStyle = {
    display: "block",
    color: "#142B4A",
    fontWeight: "600",
    marginBottom: "18px"
  };

  return (
    <>
      <Navbar />

      <div style={{
        background: "#F6F8FB",
        minHeight: "100vh",
        padding: "45px 20px"
      }}>

        <div style={{
          maxWidth: "750px",
          margin: "0 auto",
          background: "#FFFFFF",
          padding: "35px",
          borderRadius: "14px",
          boxShadow: "0 8px 30px rgba(20,43,74,0.08)"
        }}>

          <h1 style={{
            color: "#142B4A",
            marginBottom: "8px"
          }}>
            Add PG Listing
          </h1>

          <p style={{
            color: "#526174",
            marginBottom: "30px"
          }}>
            Enter your PG details to publish a new listing on StayNest.
          </p>

          {error && (
            <p style={{
              color: "#B42318",
              background: "#FEECEC",
              padding: "12px",
              borderRadius: "7px",
              marginBottom: "20px"
            }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>

            {/* PG NAME */}
            <label style={labelStyle}>
              PG Name *
              <input
                style={inputStyle}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Example: Sunshine Girls PG"
                required
              />
            </label>

            {/* DESCRIPTION */}
            <label style={labelStyle}>
              Description *
              <textarea
                style={{ ...inputStyle, minHeight: "110px" }}
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your PG..."
                required
              />
            </label>

            {/* RENT */}
            <label style={labelStyle}>
              Monthly Rent (₹) *
              <input
                style={inputStyle}
                type="number"
                name="rent"
                min="1"
                value={formData.rent}
                onChange={handleChange}
                placeholder="Example: 8000"
                required
              />
            </label>

            {/* SECURITY DEPOSIT */}
            <label style={labelStyle}>
              Security Deposit (₹)
              <input
                style={inputStyle}
                type="number"
                name="securityDeposit"
                min="0"
                value={formData.securityDeposit}
                onChange={handleChange}
                placeholder="Example: 5000"
              />
            </label>

            {/* GENDER PREFERENCE */}
            <label style={labelStyle}>
              Gender Preference *
              <select
                style={inputStyle}
                name="genderPreference"
                value={formData.genderPreference}
                onChange={handleChange}
                required
              >
                <option value="any">Any</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </label>

            {/* FACILITIES */}
            <label style={labelStyle}>
              Facilities
              <textarea
                style={{ ...inputStyle, minHeight: "85px" }}
                name="facilities"
                value={formData.facilities}
                onChange={handleChange}
                placeholder="WiFi, AC, Laundry, Food, Parking"
              />
              <small style={{ color: "#8793A3" }}>
                Separate facilities using commas.
              </small>
            </label>

            {/* ADDRESS */}
            <label style={labelStyle}>
              Full Address *
              <input
                style={inputStyle}
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter complete PG address"
                required
              />
            </label>

            {/* CITY */}
            <label style={labelStyle}>
              City *
              <input
                style={inputStyle}
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Example: Lucknow"
                required
              />
            </label>

            {/* PHOTOS */}
            <label style={labelStyle}>
              Photo URLs
              <textarea
                style={{ ...inputStyle, minHeight: "85px" }}
                name="photos"
                value={formData.photos}
                onChange={handleChange}
                placeholder={"Paste image URLs here, one per line"}
              />
              <small style={{ color: "#8793A3" }}>
                For now, paste image URLs separated by commas or new lines.
                Actual image uploading will be implemented later.
              </small>
            </label>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                background: "#142B4A",
                color: "#FFFFFF",
                padding: "14px",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1
              }}
            >
              {loading ? "Creating Listing..." : "Create PG Listing"}
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default AddListing;
