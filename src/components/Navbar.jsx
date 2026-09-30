// src/components/Navbar/Navbar.jsx
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();

  // Get logged-in user from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  });

  // Keep the user state in sync (useful if user updates role/profile)
  useEffect(() => {
    const handleStorageChange = () => {
      const user = localStorage.getItem("currentUser");
      setCurrentUser(user ? JSON.parse(user) : null);
    };

    // Listen for storage changes in other tabs
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/");
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/">MyBlog</Link>
        </div>

        {/* Navigation */}
        <div className="navbar-links">
          {/* Home */}
          <Link to="/">Home</Link>

          {/* Create Blog */}
          <Link to="/create-blog">Create Blog</Link>

          {/* ================= NOT LOGGED IN ================= */}
          {!currentUser && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}

          {/* ================= LOGGED IN ================= */}
          {currentUser && (
            <>
              {/* Profile (Common to both User & Admin) */}
              <Link to="/profile">Profile</Link>

              {/* ***ADMIN SPECIFIC LINK*** */}
              {currentUser.role === 'admin' && (
                <Link to="/dashboard" className="admin-link">
                  Dashboard
                </Link>
              )}

              {/* Logout */}
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;