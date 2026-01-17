import React from 'react';
import "./Navbar.css";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Navbar({ role, setRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Rostdan ham tizimdan chiqmoqchimisiz?")) {
      setRole(null);
      toast.success("Tizimdan muvaffaqiyatli chiqdingiz!");
      navigate("/login", { replace: true });
    }
  };

  const getRoleName = (role) => {
    switch(role) {
      case 'admin': return 'Administrator';
      case 'manager': return 'Meneger';
      case 'teacher': return 'Ustoz';
      case 'student': return 'Talaba';
      default: return role;
    }
  };

  return (
    <div className="navbar">
      <div className="navbar-content">
        <div className="navbar-title">
          <h2>iTeach - IT Markaz Boshqaruv Tizimi</h2>
        </div>
        <div className="navbar-user">
          <span className="user-role">{getRoleName(role)}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Chiqish
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;