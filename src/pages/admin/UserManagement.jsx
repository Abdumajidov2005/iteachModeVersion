import React, { useState } from "react";
import { users, ROLES } from "../../services/data";
import "./UserManagement.css";
import { toast } from "react-toastify";

function UserManagement() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    name: "",
    role: ROLES.STUDENT
  });

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.username || !newUser.password || !newUser.name) {
      toast.error("Barcha maydonlarni to'ldiring!");
      return;
    }

    const userExists = users.find(u => u.username === newUser.username);
    if (userExists) {
      toast.error("Bu login allaqachon mavjud!");
      return;
    }

    const user = {
      ...newUser,
      id: users.length + 1
    };
    
    users.push(user);
    toast.success("Foydalanuvchi muvaffaqiyatli qo'shildi!");
    
    setNewUser({
      username: "",
      password: "",
      name: "",
      role: ROLES.STUDENT
    });
    setShowAddForm(false);
  };

  const handleEditUser = (user) => {
    setEditingUser({...user});
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();
    const userIndex = users.findIndex(u => u.id === editingUser.id);
    if (userIndex !== -1) {
      users[userIndex] = editingUser;
      toast.success("Foydalanuvchi ma'lumotlari yangilandi!");
      setEditingUser(null);
    }
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm("Rostdan ham bu foydalanuvchini o'chirmoqchimisiz?")) {
      const userIndex = users.findIndex(u => u.id === userId);
      if (userIndex !== -1) {
        users.splice(userIndex, 1);
        toast.success("Foydalanuvchi o'chirildi!");
      }
    }
  };

  const getRoleColor = (role) => {
    switch(role) {
      case ROLES.ADMIN: return "#dc3545";
      case ROLES.MANAGER: return "#6f42c1";
      case ROLES.TEACHER: return "#007bff";
      case ROLES.STUDENT: return "#28a745";
      default: return "#6c757d";
    }
  };

  const getRoleName = (role) => {
    switch(role) {
      case ROLES.ADMIN: return "Admin";
      case ROLES.MANAGER: return "Meneger";
      case ROLES.TEACHER: return "Ustoz";
      case ROLES.STUDENT: return "Talaba";
      default: return role;
    }
  };

  return (
    <div className="user-management">
      <div className="management-header">
        <h1>Foydalanuvchilar boshqaruvi</h1>
        <button 
          className="add-user-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Bekor qilish" : "Yangi foydalanuvchi"}
        </button>
      </div>

      {showAddForm && (
        <div className="add-user-form">
          <h2>Yangi foydalanuvchi qo'shish</h2>
          <form onSubmit={handleAddUser}>
            <div className="form-row">
              <div className="form-group">
                <label>Ism-familiya:</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  placeholder="Ism-familiyani kiriting..."
                />
              </div>
              <div className="form-group">
                <label>Login:</label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                  placeholder="Login kiriting..."
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Parol:</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  placeholder="Parol kiriting..."
                />
              </div>
              <div className="form-group">
                <label>Rol:</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                >
                  <option value={ROLES.STUDENT}>Talaba</option>
                  <option value={ROLES.TEACHER}>Ustoz</option>
                  <option value={ROLES.MANAGER}>Meneger</option>
                  <option value={ROLES.ADMIN}>Admin</option>
                </select>
              </div>
            </div>
            <button type="submit" className="submit-btn">Qo'shish</button>
          </form>
        </div>
      )}

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Ism-familiya</th>
              <th>Login</th>
              <th>Rol</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>
                  <span 
                    className="role-badge" 
                    style={{backgroundColor: getRoleColor(user.role)}}
                  >
                    {getRoleName(user.role)}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="edit-btn"
                      onClick={() => handleEditUser(user)}
                    >
                      Tahrirlash
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      O'chirish
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingUser && (
        <div className="edit-modal">
          <div className="modal-content">
            <h2>Foydalanuvchini tahrirlash</h2>
            <form onSubmit={handleUpdateUser}>
              <div className="form-group">
                <label>Ism-familiya:</label>
                <input
                  type="text"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Login:</label>
                <input
                  type="text"
                  value={editingUser.username}
                  onChange={(e) => setEditingUser({...editingUser, username: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Parol:</label>
                <input
                  type="password"
                  value={editingUser.password}
                  onChange={(e) => setEditingUser({...editingUser, password: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Rol:</label>
                <select
                  value={editingUser.role}
                  onChange={(e) => setEditingUser({...editingUser, role: e.target.value})}
                >
                  <option value={ROLES.STUDENT}>Talaba</option>
                  <option value={ROLES.TEACHER}>Ustoz</option>
                  <option value={ROLES.MANAGER}>Meneger</option>
                  <option value={ROLES.ADMIN}>Admin</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="submit" className="save-btn">Saqlash</button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setEditingUser(null)}
                >
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;