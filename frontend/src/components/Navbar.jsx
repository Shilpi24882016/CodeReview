import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">{"</>"}</span>
        Code<span>Review</span>
      </Link>

      <nav className="nav-links">
        {isAuthenticated ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/codes">Explore</NavLink>
            <NavLink to="/my-submissions">My Codes</NavLink>
            <NavLink to="/my-reviews">Reviews</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>

      <div className="nav-actions">
        {isAuthenticated ? (
          <>
            <span className="user-name">
              Hi, {user?.name || "Developer"}
            </span>
            <button className="btn btn-dark btn-small" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/register" className="btn btn-yellow btn-small">
            Get Started
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;