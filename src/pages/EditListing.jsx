
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    rent: "",
    securityDeposit: 0,
    genderPreference: "any",
    facilities: "",
    address: "",
    city: "",
    photos: "",
    availability: true
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // STEP 1: Fetch existing PG details
  useEffect(() => {
    const fetchPG = async () => {
      try {
        if (!id) {
          throw new Error("PG listing ID is missing.");
        }

        const response = await fetch(
          `http://localhost:5000/api/pgs/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch PG details.");
        }

        const pg = data.pg;

        if (!pg) {
          throw new Error("PG listing not found.");
        }

        // STEP 2: Fill the form with existing PG details
        setFormData({
          name: pg.name || "",
          description: pg.description || "",
          rent: pg.rent ?? "",
          securityDeposit: pg.securityDeposit ?? 0,
          genderPreference: pg.genderPreference || "any",
          facilities: (pg.facilities || []).join(", "),
          address: pg.address || "",
          city: pg.city || "",
          photos: (pg.photos || []).join("\n"),
          availability: pg.availability ?? true
        });

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPG();
  }, [id]);

  // STEP 3: Handle form input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // STEP 4: Submit updated PG details
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please log in again to update this listing.");
      return;
    }

    if (
      !formData.name.trim() ||
      !formData.description.trim() ||
      !formData.rent ||
      !formData.address.trim() ||
      !formData.city.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const rent = Number(formData.rent);
    const securityDeposit = Number(formData.securityDeposit);

    if (
      !Number.isFinite(rent) ||
      rent <= 0 ||
      !Number.isFinite(securityDeposit) ||
      securityDeposit < 0
    ) {
      setError("Enter a valid rent and security deposit.");
      return;
    }

    // Prepare data in the format expected by the backend
    const updatedData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      rent,
      securityDeposit,
      genderPreference: formData.genderPreference,

      facilities: formData.facilities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      address: formData.address.trim(),
      city: formData.city.trim(),

      photos: formData.photos
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),

      availability: formData.availability
    };

    try {
      setSaving(true);

      const response = await fetch(
        `http://localhost:5000/api/pgs/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(updatedData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update PG listing.");
      }

      alert("PG listing updated successfully!");
      navigate("/owner/dashboard");

    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // STEP 5: Common input styling
  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #E5EAF0",
    borderRadius: "8px",
    fontSize: "15px",
    marginTop: "6px"
  };

  const fieldStyle = {
    marginBottom: "18px"
  };

  // STEP 6: Loading screen
  if (loading) {
    return (
      <h2 style={{ padding: "40px", color: "#142B4A" }}>
        Loading PG details...
      </h2>
    );
  }

  // STEP 7: Error screen if PG could not be loaded
  if (error && !formData.name) {
    return (
      <div style={{ padding: "40px" }}>
        <p style={{ color: "red" }}>{error}</p>

        <button onClick={() => navigate("/owner/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  // STEP 8: Edit Listing form
  return (
    <div
      style={{
        maxWidth: "750px",
        margin: "40px auto",
        padding: "30px",
        border: "1px solid #E5EAF0",
        borderRadius: "14px"
      }}
    >
      <h1 style={{ color: "#142B4A" }}>Edit PG Listing</h1>

      <p style={{ marginBottom: "25px" }}>
        Update your PG details below.
      </p>

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div style={fieldStyle}>
          <label>PG Name *</label>
          <input
            style={inputStyle}
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div style={fieldStyle}>
          <label>Description *</label>
          <textarea
            style={inputStyle}
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>

        <div style={fieldStyle}>
          <label>Monthly Rent (₹) *</label>
          <input
            style={inputStyle}
            type="number"
            name="rent"
            value={formData.rent}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div style={fieldStyle}>
          <label>Security Deposit (₹)</label>
          <input
            style={inputStyle}
            type="number"
            name="securityDeposit"
            value={formData.securityDeposit}
            onChange={handleChange}
            min="0"
          />
        </div>

        <div style={fieldStyle}>
          <label>Gender Preference *</label>
          <select
            style={inputStyle}
            name="genderPreference"
            value={formData.genderPreference}
            onChange={handleChange}
            required
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="any">Any</option>
          </select>
        </div>

        <div style={fieldStyle}>
          <label>Facilities</label>
          <input
            style={inputStyle}
            name="facilities"
            value={formData.facilities}
            onChange={handleChange}
            placeholder="WiFi, AC, Laundry, Food"
          />
          <small>Separate facilities with commas.</small>
        </div>

        <div style={fieldStyle}>
          <label>Address *</label>
          <input
            style={inputStyle}
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div style={fieldStyle}>
          <label>City *</label>
          <input
            style={inputStyle}
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        <div style={fieldStyle}>
          <label>Photo URLs</label>
          <textarea
            style={inputStyle}
            name="photos"
            value={formData.photos}
            onChange={handleChange}
            rows="3"
            placeholder="Enter one photo URL per line"
          />
        </div>

        <div
          style={{
            ...fieldStyle,
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <input
            type="checkbox"
            name="availability"
            checked={formData.availability}
            onChange={handleChange}
          />

          <label>PG is currently available</label>
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{
            background: "#142B4A",
            color: "white",
            padding: "13px 24px",
            border: "none",
            borderRadius: "8px",
            cursor: saving ? "not-allowed" : "pointer"
          }}
        >
          {saving ? "Saving Changes..." : "Update Listing"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/owner/dashboard")}
          style={{
            marginLeft: "12px",
            padding: "13px 24px",
            border: "1px solid #E5EAF0",
            borderRadius: "8px",
            background: "white",
            cursor: "pointer"
          }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditListing;
