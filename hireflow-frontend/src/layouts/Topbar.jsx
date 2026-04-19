import { useNavigate } from "react-router-dom";
import { FaBars, FaChevronDown } from "react-icons/fa";
import { useState, useRef, useEffect } from "react";

const Topbar = ({ setCollapsed, collapsed, setMobileOpen }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // close outside
  useEffect(() => {
    const click = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);

  return (
    <div className="topbar">

      {/* LEFT */}
      <div className="left">
        <FaBars
          className="menu-icon"
          onClick={(e) => {
            e.stopPropagation();
            if (window.innerWidth <= 768) {
              setMobileOpen(true);
            } else {
              setCollapsed(!collapsed);
            }
          }}
        />

        <h5 className="mb-0 title">Dashboard</h5>
      </div>

      {/* RIGHT */}
      <div className="right" ref={ref}>

        {/* Visit */}
        <button className="visit-btn" onClick={() => navigate("/")}>
          Visit Site
        </button>

        {/* Profile */}
        <div className="profile-box" onClick={() => setOpen(!open)}>
          <div className="avatar">
            {user?.name?.charAt(0) || "A"}
          </div>

          <span className="name d-none d-md-block">
            {user?.name || "Admin"}
          </span>

          <FaChevronDown className="arrow" />
        </div>

        {/* Dropdown */}
        {/* Dropdown */}
{open && (
  <div className="dropdown-card">

    {/* Header */}
    <div className="dropdown-header">
      <div className="avatar big gradient">
        {user?.name?.charAt(0) || "A"}
      </div>

      <div className="user-info">
        <div className="fw-semibold name-text">
          {user?.name || "Admin"}
        </div>
        <small className="email-text">
          {user?.email || "admin@gmail.com"}
        </small>
      </div>
    </div>

    <div className="divider" />

    {/* Actions */}
    <button
      className="dropdown-item logout-btn"
      onClick={handleLogout}
    >
      Logout
    </button>

  </div>
)}
      </div>
    </div>
  );
};

export default Topbar;