import React from 'react';
import "./Leaderboard.css";
import { users, submissions, ROLES } from "../../services/data";

function Leaderboard() {
  const getStudentStats = () => {
    return users
      .filter(u => u.role === ROLES.STUDENT)
      .map(student => {
        const studentSubmissions = submissions.filter(s => s.studentId === student.id);
        const gradedSubmissions = studentSubmissions.filter(s => s.status === 'graded');
        const averageGrade = gradedSubmissions.length > 0 ? 
          (gradedSubmissions.reduce((sum, s) => sum + parseInt(s.grade || 0), 0) / gradedSubmissions.length) : 0;

        return {
          ...student,
          submissionsCount: studentSubmissions.length,
          gradedCount: gradedSubmissions.length,
          averageGrade: averageGrade.toFixed(1)
        };
      })
      .sort((a, b) => parseFloat(b.averageGrade) - parseFloat(a.averageGrade));
  };

  const studentStats = getStudentStats();

  const getRankIcon = (index) => {
    switch(index) {
      case 0: return "🥇";
      case 1: return "🥈";
      case 2: return "🥉";
      default: return `${index + 1}`;
    }
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return "#00985b";
    if (grade >= 80) return "#ffc107";
    if (grade >= 70) return "#17a2b8";
    return "#dc3545";
  };

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <h1>🏆 Talabalar reytingi</h1>
        <p>Eng yaxshi natijalar</p>
      </div>

      <div className="leaderboard-content">
        {studentStats.length === 0 ? (
          <div className="no-data">
            <p>Hozircha reyting ma'lumotlari yo'q</p>
          </div>
        ) : (
          <div className="ranking-list">
            {studentStats.map((student, index) => (
              <div key={student.id} className={`rank-item ${index < 3 ? 'top-three' : ''}`}>
                <div className="rank-position">
                  <span className="rank-icon">{getRankIcon(index)}</span>
                </div>
                
                <div className="student-info">
                  <h3>{student.name}</h3>
                  <p>@{student.username}</p>
                </div>
                
                <div className="student-stats">
                  <div className="stat">
                    <span className="stat-label">O'rtacha baho</span>
                    <span 
                      className="stat-value grade"
                      style={{color: getGradeColor(parseFloat(student.averageGrade))}}
                    >
                      {student.averageGrade || 'N/A'}
                    </span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Yuborgan ishlar</span>
                    <span className="stat-value">{student.submissionsCount}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Baholangan</span>
                    <span className="stat-value">{student.gradedCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Leaderboard;