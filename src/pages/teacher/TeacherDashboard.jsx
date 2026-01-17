import React, { useState } from "react";
import { assignments, addAssignment, submissions } from "../../services/data";
import "./TeacherDashboard.css";
import { toast } from "react-toastify";

function TeacherDashboard() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAssignment, setNewAssignment] = useState({
    title: "",
    description: "",
    dueDate: "",
    teacherId: 3, // Hozircha static
    teacherName: "Ustoz Aliyev"
  });

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!newAssignment.title || !newAssignment.description || !newAssignment.dueDate) {
      toast.error("Barcha maydonlarni to'ldiring!");
      return;
    }

    addAssignment(newAssignment);
    toast.success("Vazifa muvaffaqiyatli yaratildi!");
    setNewAssignment({
      title: "",
      description: "",
      dueDate: "",
      teacherId: 3,
      teacherName: "Ustoz Aliyev"
    });
    setShowCreateForm(false);
  };

  const getSubmissionsForAssignment = (assignmentId) => {
    return submissions.filter(s => s.assignmentId === assignmentId);
  };

  return (
    <div className="teacher-dashboard">
      <div className="dashboard-header">
        <h1>Ustoz Paneli</h1>
        <button 
          className="create-btn"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? "Bekor qilish" : "Yangi vazifa yaratish"}
        </button>
      </div>

      {showCreateForm && (
        <div className="create-assignment-form">
          <h2>Yangi vazifa yaratish</h2>
          <form onSubmit={handleCreateAssignment}>
            <div className="form-group">
              <label>Vazifa nomi:</label>
              <input
                type="text"
                value={newAssignment.title}
                onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
                placeholder="Vazifa nomini kiriting..."
              />
            </div>
            <div className="form-group">
              <label>Tavsif:</label>
              <textarea
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({...newAssignment, description: e.target.value})}
                placeholder="Vazifa tavsifini kiriting..."
                rows="4"
              />
            </div>
            <div className="form-group">
              <label>Topshirish muddati:</label>
              <input
                type="date"
                value={newAssignment.dueDate}
                onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
              />
            </div>
            <button type="submit" className="submit-btn">Vazifa yaratish</button>
          </form>
        </div>
      )}

      <div className="assignments-list">
        <h2>Mening vazifalarim</h2>
        {assignments.length === 0 ? (
          <p>Hozircha vazifalar yo'q</p>
        ) : (
          assignments.map(assignment => (
            <div key={assignment.id} className="assignment-card">
              <div className="assignment-header">
                <h3>{assignment.title}</h3>
                <span className="due-date">Muddat: {assignment.dueDate}</span>
              </div>
              <p className="assignment-description">{assignment.description}</p>
              <div className="assignment-stats">
                <span>Yuborilgan: {getSubmissionsForAssignment(assignment.id).length} ta</span>
                <span>Yaratilgan: {assignment.createdAt}</span>
              </div>
              <div className="submissions-preview">
                <h4>Yuborilgan ishlar:</h4>
                {getSubmissionsForAssignment(assignment.id).length === 0 ? (
                  <p>Hozircha hech kim yuborimagan</p>
                ) : (
                  getSubmissionsForAssignment(assignment.id).map(submission => (
                    <div key={submission.id} className="submission-item">
                      <span>{submission.studentName}</span>
                      <span>{submission.fileName}</span>
                      <span className={`status ${submission.status}`}>
                        {submission.status === 'submitted' ? 'Yuborilgan' : 'Baholangan'}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TeacherDashboard;