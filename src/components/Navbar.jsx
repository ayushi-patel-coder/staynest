
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  // Read logged-in user from localStorage
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch {
      return null;
    }
  });

  const closeMenu = () => setMenuOpen(false);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    closeMenu();

    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          Stay<span>Nest.</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* NAVIGATION LINKS */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          {user?.role === "student" && (
            <Link to="/#explore" onClick={closeMenu}>
              Explore PGs
            </Link>
          )}

          <Link to="/#about" onClick={closeMenu}>
            About
          </Link>

          {user?.role === "owner" && (
            <Link to="/owner/dashboard" onClick={closeMenu}>
              Owner Dashboard
            </Link>
          )}

        </nav>

        {/* AUTHENTICATION ACTIONS */}
        <div className="nav-actions">

          {!user ? (
            <>
              <Link
                to="/login"
                className="login-link"
                onClick={closeMenu}
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="signup-btn"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </>
          ) : (
            <>
              <span className="welcome-user">
                Hi, {user.name?.split(" ")[0]}
              </span>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </div>

      </div>
    </header>
  );
}

export default Navbar;
