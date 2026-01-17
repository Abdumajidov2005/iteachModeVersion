import React from "react";
import "./Sidebar.css";
import { FiSun } from "react-icons/fi";
import { BsMoonStars } from "react-icons/bs";
import { Link, useLocation } from "react-router-dom";
import { ROLES } from "../../services/data";

function Sidebar({ role }) {
  const location = useLocation();

  const getMenuItems = () => {
    switch(role) {
      case ROLES.ADMIN:
        return [
          { path: "/admin", label: "Admin Panel", icon: "👑" },
          { path: "/admin/users", label: "Foydalanuvchilar", icon: "👥" },
          { path: "/admin/reports", label: "Hisobotlar", icon: "📊" },
          { path: "/", label: "Dashboard", icon: "📈" },
          { path: "/leaderboard", label: "Leaderboard", icon: "🏆" },
          { path: "/profile", label: "Profil", icon: "👤" }
        ];
      case ROLES.MANAGER:
        return [
          { path: "/", label: "Dashboard", icon: "📊" },
          { path: "/leaderboard", label: "Leaderboard", icon: "🏆" },
          { path: "/profile", label: "Profil", icon: "�" }
        ];
      case ROLES.TEACHER:
        return [
          { path: "/teacher/dashboard", label: "Mening vazifalarim", icon: "📚" },
          { path: "/teacher/grade", label: "Ishlarni baholash", icon: "✅" },
          { path: "/leaderboard", label: "Leaderboard", icon: "🏆" },
          { path: "/profile", label: "Profil", icon: "👤" }
        ];
      case ROLES.STUDENT:
        return [
          { path: "/student/dashboard", label: "Mening vazifalarim", icon: "📖" },
          { path: "/profile", label: "Profil", icon: "👤" }
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  return (
    <>
      <div className="panel_sidebar">
        <div className="sidebar_logo">
          <img src="/imgs/logo iteach 1.png" alt="iTeach Logo" />
        </div>
        <ul className="panel_links">
          {menuItems.map((item, index) => (
            <li key={index} className={location.pathname === item.path ? 'active' : ''}>
              <Link to={item.path}>
                <span className="menu-icon">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="panel_darkMode">
          <span>
            <FiSun />
          </span>
          <span>
            <BsMoonStars />
          </span>
          <h1>Light</h1>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
