import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Bosh sahifa</h1>
        <p>IT Markaz boshqaruv tizimiga xush kelibsiz!</p>
      </div>
      
      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>Tizim haqida</h2>
          <p>Bu tizim IT markaz uchun yaratilgan to'liq boshqaruv platformasidir.</p>
          <ul>
            <li>✅ Foydalanuvchilar boshqaruvi</li>
            <li>✅ Vazifalar tizimi</li>
            <li>✅ Baho berish tizimi</li>
            <li>✅ Hisobotlar va statistika</li>
            <li>✅ Profil boshqaruvi</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
