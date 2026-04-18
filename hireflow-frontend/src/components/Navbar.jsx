import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUserShield, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const [open, setOpen] = useState(false);

  const handleAdminClick = () => {
    if (token) navigate("/admin/dashboard");
    else navigate("/login");
  };

  return (
    <nav className="navbar-pro">
      <div className="container-pro">

        {/* LOGO */}
        <Link className="logo" to="/">
          HireFlow
        </Link>

        {/* DESKTOP MENU */}
        <div className="nav-actions desktop">
          <Link
            to="/careers"
            className={`nav-link ${
              location.pathname === "/careers" ? "active" : ""
            }`}
          >
            Careers
          </Link>

          <button className="btn-primary" onClick={handleAdminClick}>
            <FaUserShield />
            {token ? "Dashboard" : "Admin Login"}
          </button>
        </div>

        {/* MOBILE MENU ICON */}
        <div className="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div className="mobile-dropdown">
          <Link to="/careers" onClick={() => setOpen(false)}>
            Careers
          </Link>

          <button onClick={handleAdminClick}>
            {token ? "Dashboard" : "Admin Login"}
          </button>
        </div>
      )}

      {/* STYLES */}
      <style>{`

        .navbar-pro {
          position: sticky;
          top: 0;
          width: 100%;
          z-index: 1000;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .container-pro {
          max-width: 1200px;
          margin: auto;
          padding: 14px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-weight: 700;
          font-size: 22px;
          color: white;
          text-decoration: none;
        }

        /* DESKTOP */
        .desktop {
          display: flex;
          gap: 14px;
          align-items: center;
        }

        .nav-link {
          color: #cbd5f5;
          text-decoration: none;
          padding: 6px 12px;
          border-radius: 8px;
          transition: 0.3s;
        }

        .nav-link:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .nav-link.active {
          background: rgba(99,102,241,0.2);
          color: white;
        }

        .btn-primary {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
        }

        /* MOBILE ICON */
        .mobile-menu {
          display: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
        }

        /* MOBILE DROPDOWN */
        .mobile-dropdown {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 15px 20px;
          background: #0f172a;
          animation: slideDown 0.3s ease;
        }

        .mobile-dropdown a,
        .mobile-dropdown button {
          text-align: left;
          background: none;
          border: none;
          color: white;
          padding: 10px;
          border-radius: 8px;
        }

        .mobile-dropdown a:hover,
        .mobile-dropdown button:hover {
          background: rgba(255,255,255,0.1);
        }

        /* ANIMATION */
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* RESPONSIVE */
        @media(max-width:768px){
          .desktop {
            display: none;
          }

          .mobile-menu {
            display: block;
          }
        }

      `}</style>
    </nav>
  );
};

export default Navbar;