
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaUserShield, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 40);
    });
  }, []);

  return (
    <nav className={`navbar-pro ${scrolled ? "scrolled" : ""}`}>
      <div className="container-pro">

        <Link className="logo" to="/">
          Hire<span>Flow</span>
        </Link>

        <div className="nav-actions desktop">
          <Link
            to="/careers"
            className={`nav-link ${
              location.pathname === "/careers" ? "active" : ""
            }`}
          >
            Careers
          </Link>

          <button className="btn-primary" onClick={() => navigate(token ? "/admin/dashboard" : "/login")}>
            <FaUserShield />
            {token ? "Dashboard" : "Admin Login"}
          </button>
        </div>

        <div className="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {open && (
        <div className="mobile-dropdown">
          <Link to="/careers" onClick={() => setOpen(false)}>Careers</Link>
          <button onClick={() => navigate(token ? "/admin/dashboard" : "/login")}>
            {token ? "Dashboard" : "Admin Login"}
          </button>
        </div>
      )}

      <style>{`
        .navbar-pro {
          position: fixed;
          width: 100%;
          z-index: 1000;
          transition: 0.3s;
          backdrop-filter: blur(12px);
        }

        .navbar-pro.scrolled {
          background: rgba(15, 23, 42, 0.9);
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .container-pro {
          max-width: 1200px;
          margin: auto;
          padding: 16px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 24px;
          font-weight: 800;
          color: white;
        }

        .logo span {
          color: #8b5cf6;
        }

        .desktop {
          display: flex;
          gap: 16px;
        }

        .nav-link {
          color: #cbd5f5;
          padding: 6px 12px;
          border-radius: 10px;
        }

        .nav-link:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .btn-primary {
          display: flex;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 10px;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: white;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(99,102,241,0.4);
        }

        .btn-primary:hover {
          transform: translateY(-2px) scale(1.02);
        }

        .mobile-menu {
          display: none;
          color: white;
        }

        .mobile-dropdown {
          background: #0f172a;
          padding: 15px;
        }

        @media(max-width:768px){
          .desktop { display: none; }
          .mobile-menu { display: block; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;