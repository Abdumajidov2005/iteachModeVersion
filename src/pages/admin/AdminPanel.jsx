import React, { useState } from "react";
import { users, assignments, submissions, ROLES } from "../../services/data";
import "./AdminPanel.css";

function AdminPanel() {
  const [activeTab, setActiveTab] = useState("users");

  const getUsersByRole = (role) => {
    return users.filter(user => user.role === role);
  };

  const getAssignmentStats = () => {
    return {
      total: assignments.length,
      active: assignments.filter(a => a.status === 'active').length,
      totalSubmissions: submissions.length,
      gradedSubmissions: submissions.filter(s => s.status === 'graded').length
    };
  };

  const stats = getAssignmentStats();

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <p>IT Markaz boshqaruv paneli</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Jami foydalanuvchilar</h3>
          <div className="stat-number">{users.length}</div>
        </div>
        <div className="stat-card">
          <h3>Ustozlar</h3>
          <div className="stat-number">{getUsersByRole(ROLES.TEACHER).length}</div>
        </div>
        <div className="stat-card">
          <h3>Talabalar</h3>
          <div className="stat-number">{getUsersByRole(ROLES.STUDENT).length}</div>
        </div>
        <div className="stat-card">
          <h3>Jami vazifalar</h3>
          <div className="stat-number">{stats.total}</div>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Foydalanuvchilar
        </button>
        <button 
          className={`tab-btn ${activeTab === 'assignments' ? 'active' : ''}`}
          onClick={() => setActiveTab('assignments')}
        >
          Vazifalar
        </button>
        <button 
          className={`tab-btn ${activeTab === 'submissions' ? 'active' : ''}`}
          onClick={() => setActiveTab('submissions')}
        >
          Yuborilgan ishlar
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'users' && (
          <div className="users-section">
            <h2>Barcha foydalanuvchilar</h2>
            <div className="users-grid">
              {Object.values(ROLES).map(role => (
                <div key={role} className="role-section">
                  <h3>{role === 'admin' ? 'Adminlar' : 
                       role === 'manager' ? 'Menejerlar' :
                       role === 'teacher' ? 'Ustozlar' : 'Talabalar'}</h3>
                  <div className="users-list">
                    {getUsersByRole(role).map(user => (
                      <div key={user.id} className="user-card">
                        <div className="user-info">
                          <h4>{user.name}</h4>
                          <p>Login: {user.username}</p>
                          <span className={`role-badge ${user.role}`}>
                            {user.role}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="assignments-section">
            <h2>Barcha vazifalar</h2>
            <div className="assignments-list">
              {assignments.map(assignment => (
                <div key={assignment.id} className="assignment-item">
                  <div className="assignment-info">
                    <h3>{assignment.title}</h3>
                    <p>{assignment.description}</p>
                    <div className="assignment-meta">
                      <span>Ustoz: {assignment.teacherName}</span>
                      <span>Yaratilgan: {assignment.createdAt}</span>
                      <span>Muddat: {assignment.dueDate}</span>
                    </div>
                  </div>
                  <div className="assignment-stats">
                    <div className="stat">
                      <span className="stat-label">Yuborilgan:</span>
                      <span className="stat-value">
                        {submissions.filter(s => s.assignmentId === assignment.id).length}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="submissions-section">
            <h2>Yuborilgan ishlar</h2>
            <div className="submissions-list">
              {submissions.map(submission => {
                const assignment = assignments.find(a => a.id === submission.assignmentId);
                return (
                  <div key={submission.id} className="submission-item">
                    <div className="submission-info">
                      <h3>{assignment?.title}</h3>
                      <div className="submission-details">
                        <p><strong>Talaba:</strong> {submission.studentName}</p>
                        <p><strong>Fayl:</strong> {submission.fileName}</p>
                        <p><strong>Yuborilgan:</strong> {submission.submittedAt}</p>
                      </div>
                    </div>
                    <div className="submission-status">
                      <span className={`status-badge ${submission.status}`}>
                        {submission.status === 'submitted' ? 'Tekshirilmoqda' : 'Baholangan'}
                      </span>
                      {submission.grade && (
                        <div className="grade-display">
                          <strong>Baho: {submission.grade}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;