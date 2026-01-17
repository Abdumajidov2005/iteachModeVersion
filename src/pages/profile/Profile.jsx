import React, { useState } from "react";
import { users } from "../../services/data";
import "./Profile.css";
import { toast } from "react-toastify";

function Profile({ currentUserId = 1 }) {
  const [user, setUser] = useState(users.find(u => u.id === currentUserId) || users[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    username: user.username,
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    
    if (editForm.newPassword && editForm.newPassword !== editForm.confirmPassword) {
      toast.error("Yangi parollar mos kelmaydi!");
      return;
    }

    if (editForm.newPassword && editForm.currentPassword !== user.password) {
      toast.error("Joriy parol noto'g'ri!");
      return;
    }

    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = {
        ...users[userIndex],
        name: editForm.name,
        username: editForm.username,
        password: editForm.newPassword || users[userIndex].password
      };
      
      setUser(users[userIndex]);
      toast.success("Profil muvaffaqiyatli yangilandi!");
      setIsEditing(false);
      setEditForm({
        ...editForm,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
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

  const getRoleColor = (role) => {
    switch(role) {
      case 'admin': return '#dc3545';
      case 'manager': return '#6f42c1';
      case 'teacher': return '#007bff';
      case 'student': return '#28a745';
      default: return '#6c757d';
    }
  };

  return (
    <div className="profile">
      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            <div className="avatar-circle" style={{backgroundColor: getRoleColor(user.role)}}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="username">@{user.username}</p>
            <span 
              className="role-badge" 
              style={{backgroundColor: getRoleColor(user.role)}}
            >
              {getRoleName(user.role)}
            </span>
          </div>
          <div className="profile-actions">
            <button 
              className="edit-btn"
              onClick={() => {
                setIsEditing(!isEditing);
                setEditForm({
                  name: user.name,
                  username: user.username,
                  currentPassword: "",
                  newPassword: "",
                  confirmPassword: ""
                });
              }}
            >
              {isEditing ? 'Bekor qilish' : 'Tahrirlash'}
            </button>
          </div>
        </div>

        {isEditing ? (
          <div className="edit-form">
            <h2>Profilni tahrirlash</h2>
            <form onSubmit={handleSaveProfile}>
              <div className="form-section">
                <h3>Asosiy ma'lumotlar</h3>
                <div className="form-group">
                  <label>Ism-familiya:</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Login:</label>
                  <input
                    type="text"
                    value={editForm.username}
                    onChange={(e) => setEditForm({...editForm, username: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Parolni o'zgartirish</h3>
                <div className="form-group">
                  <label>Joriy parol:</label>
                  <input
                    type="password"
                    value={editForm.currentPassword}
                    onChange={(e) => setEditForm({...editForm, currentPassword: e.target.value})}
                    placeholder="Parolni o'zgartirish uchun kiriting"
                  />
                </div>
                <div className="form-group">
                  <label>Yangi parol:</label>
                  <input
                    type="password"
                    value={editForm.newPassword}
                    onChange={(e) => setEditForm({...editForm, newPassword: e.target.value})}
                    placeholder="Yangi parolni kiriting"
                  />
                </div>
                <div className="form-group">
                  <label>Yangi parolni tasdiqlang:</label>
                  <input
                    type="password"
                    value={editForm.confirmPassword}
                    onChange={(e) => setEditForm({...editForm, confirmPassword: e.target.value})}
                    placeholder="Yangi parolni qayta kiriting"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  Saqlash
                </button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="profile-details">
            <div className="details-section">
              <h2>Profil ma'lumotlari</h2>
              <div className="detail-item">
                <label>Ism-familiya:</label>
                <span>{user.name}</span>
              </div>
              <div className="detail-item">
                <label>Login:</label>
                <span>{user.username}</span>
              </div>
              <div className="detail-item">
                <label>Rol:</label>
                <span>{getRoleName(user.role)}</span>
              </div>
              <div className="detail-item">
                <label>ID:</label>
                <span>#{user.id}</span>
              </div>
            </div>

            <div className="activity-section">
              <h2>Faollik statistikasi</h2>
              <div className="activity-stats">
                {user.role === 'student' && (
                  <>
                    <div className="stat-item">
                      <span className="stat-label">Yuborgan ishlar:</span>
                      <span className="stat-value">
                        {require("../../services/data").submissions.filter(s => s.studentId === user.id).length}
                      </span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Baholangan ishlar:</span>
                      <span className="stat-value">
                        {require("../../services/data").submissions.filter(s => s.studentId === user.id && s.status === 'graded').length}
                      </span>
                    </div>
                  </>
                )}
                {user.role === 'teacher' && (
                  <>
                    <div className="stat-item">
                      <span className="stat-label">Yaratgan vazifalar:</span>
                      <span className="stat-value">
                        {require("../../services/data").assignments.filter(a => a.teacherId === user.id).length}
                      </span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Qabul qilingan ishlar:</span>
                      <span className="stat-value">
                        {require("../../services/data").submissions.filter(s => 
                          require("../../services/data").assignments.some(a => a.id === s.assignmentId && a.teacherId === user.id)
                        ).length}
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;