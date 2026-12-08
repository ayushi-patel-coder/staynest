
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      if (data.user.role === "owner") {
        navigate("/owner/dashboard");
      } else {
        navigate("/");
      }

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#F6F8FB",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "24px"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "450px",
        backgroundColor: "#FFFFFF",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 8px 30px rgba(20, 43, 74, 0.08)"
      }}>

        <h1 style={{
          color: "#142B4A",
          textAlign: "center",
          marginBottom: "10px"
        }}>
          Create Account
        </h1>

        <p style={{
          textAlign: "center",
          color: "#8793A3",
          marginBottom: "30px"
        }}>
          Join StayNest today
        </p>

        <form onSubmit={handleRegister}>

          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            style={inputStyle}
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            style={inputStyle}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            minLength={6}
            required
            style={inputStyle}
          />

          <label>Register As</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="student">Student</option>
            <option value="owner">PG Owner</option>
          </select>

          {error && (
            <p style={{
              color: "#D32F2F",
              marginBottom: "15px",
              fontSize: "14px"
            }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              backgroundColor: "#142B4A",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              marginTop: "10px",
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <p style={{
          textAlign: "center",
          marginTop: "25px",
          color: "#526174"
        }}>
          Already have an account?{" "}
          <Link to="/login" style={{
            color: "#142B4A",
            fontWeight: "600"
          }}>
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  border: "1px solid #E5EAF0",
  borderRadius: "8px",
  marginTop: "8px",
  marginBottom: "20px",
  fontSize: "15px",
  display: "block",
  backgroundColor: "#FFFFFF"
};

export default Register;
