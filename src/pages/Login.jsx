
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Save authentication details
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect according to user role
      if (data.user.role === "owner") {
        navigate("/owner/dashboard");
      } else if (data.user.role === "student") {
        navigate("/");
      } else {
        setError("Invalid user role.");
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
        maxWidth: "430px",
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
          Welcome Back!
        </h1>

        <p style={{
          textAlign: "center",
          color: "#8793A3",
          marginBottom: "30px"
        }}>
          Login to your StayNest account
        </p>

        <form onSubmit={handleLogin}>

          <label style={{ display: "block", marginBottom: "8px" }}>
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            style={{
              width: "100%",
              padding: "13px",
              border: "1px solid #E5EAF0",
              borderRadius: "8px",
              marginBottom: "20px",
              fontSize: "15px"
            }}
          />

          <label style={{ display: "block", marginBottom: "8px" }}>
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            style={{
              width: "100%",
              padding: "13px",
              border: "1px solid #E5EAF0",
              borderRadius: "8px",
              marginBottom: "20px",
              fontSize: "15px"
            }}
          />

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
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p style={{
          textAlign: "center",
          marginTop: "25px",
          color: "#526174"
        }}>
          Don't have an account?{" "}
          <Link
            to="/"
            style={{
              color: "#142B4A",
              fontWeight: "600"
            }}
          >
            Back to Home
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
