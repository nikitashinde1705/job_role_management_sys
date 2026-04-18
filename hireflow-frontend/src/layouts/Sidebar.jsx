import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaPlus,
  FaUsers
} from "react-icons/fa";

const Sidebar = ({ collapsed, mobileOpen, setMobileOpen }) => {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaHome /> },
    { name: "Job Roles", path: "/admin/jobs", icon: <FaBriefcase /> },
    { name: "Add Job", path: "/admin/add-job", icon: <FaPlus /> },
    { name: "Applications", path: "/admin/applications", icon: <FaUsers /> },
  ];

  return (
    <div
      className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "open" : ""}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Logo */}
      <div className="logo">
        {collapsed ? "HF" : "HireFlow"}
      </div>

      {/* Menu */}
      <div className="menu mt-2">
        {menu.map((item) => {
          const isActive = location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              title={collapsed ? item.name : ""}
              onClick={() => setMobileOpen(false)}
              className={`menu-item ${isActive ? "active" : ""}`}
            >
              <span className="icon">{item.icon}</span>

              {!collapsed && (
                <span className="text">{item.name}</span>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default Sidebar;