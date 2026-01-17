import React, { useState } from "react";
import { assignments, submissions, submitAssignment } from "../../services/data";
import "./StudentDashboard.css";
import { toast } from "react-toastify";

function StudentDashboard() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadingAssignmentId, setUploadingAssignmentId] = useState(null);
  const studentId = 5; // Hozircha static
  const studentName = "Talaba Ahmadov";

  const handleFileSelect = (e, assignmentId) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadingAssignmentId(assignmentId);
    }
  };

  const handleSubmitAssignment = (assignmentId) => {
    if (!selectedFile) {
      toast.error("Iltimos, fayl tanlang!");
      return;
    }

    // Fayl yuklash simulatsiyasi
    const fileUrl = `/uploads/${selectedFile.name}`;
    
    const submission = {
      assignmentId,
      studentId,
      studentName,
      fileName: selectedFile.name,
      fileUrl
    };

    submitAssignment(submission);
    toast.success("Vazifa muvaffaqiyatli yuborildi!");
    setSelectedFile(null);
    setUploadingAssignmentId(null);
  };

  const getMySubmission = (assignmentId) => {
    return submissions.find(s => s.assignmentId === assignmentId && s.studentId === studentId);
  };

  const isOverdue = (dueDate) => {
    const today = new Date().toISOString().split('T')[0];
    return today > dueDate;
  };

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>Talaba Paneli</h1>
        <p>Salom, {studentName}!</p>
      </div>

      <div className="assignments-section">
        <h2>Mavjud vazifalar</h2>
        {assignments.length === 0 ? (
          <p>Hozircha vazifalar yo'q</p>
        ) : (
          assignments.map(assignment => {
            const mySubmission = getMySubmission(assignment.id);
            const overdue = isOverdue(assignment.dueDate);
            
            return (
              <div key={assignment.id} className={`assignment-card ${overdue ? 'overdue' : ''}`}>
                <div className="assignment-header">
                  <h3>{assignment.title}</h3>
                  <div className="assignment-meta">
                    <span className="teacher">Ustoz: {assignment.teacherName}</span>
                    <span className={`due-date ${overdue ? 'overdue' : ''}`}>
                      Muddat: {assignment.dueDate}
                    </span>
                  </div>
                </div>
                
                <p className="assignment-description">{assignment.description}</p>
                
                {mySubmission ? (
                  <div className="submission-status">
                    <div className="submitted-info">
                      <h4>✅ Yuborilgan</h4>
                      <p>Fayl: {mySubmission.fileName}</p>
                      <p>Yuborilgan vaqt: {mySubmission.submittedAt}</p>
                      {mySubmission.grade && (
                        <div className="grade-info">
                          <p><strong>Baho: {mySubmission.grade}</strong></p>
                          {mySubmission.feedback && (
                            <p>Izoh: {mySubmission.feedback}</p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="upload-section">
                    <div className="file-upload">
                      <input
                        type="file"
                        id={`file-${assignment.id}`}
                        onChange={(e) => handleFileSelect(e, assignment.id)}
                        accept=".zip,.rar,.pdf,.doc,.docx,.txt"
                      />
                      <label htmlFor={`file-${assignment.id}`} className="file-label">
                        {selectedFile && uploadingAssignmentId === assignment.id 
                          ? selectedFile.name 
                          : "Fayl tanlash"}
                      </label>
                    </div>
                    
                    {selectedFile && uploadingAssignmentId === assignment.id && (
                      <button 
                        className="submit-btn"
                        onClick={() => handleSubmitAssignment(assignment.id)}
                        disabled={overdue}
                      >
                        {overdue ? "Muddat o'tgan" : "Vazifani yuborish"}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="my-submissions">
        <h2>Mening yuborgan vazifalarim</h2>
        {submissions.filter(s => s.studentId === studentId).length === 0 ? (
          <p>Hozircha hech qanday vazifa yuborilmagan</p>
        ) : (
          submissions
            .filter(s => s.studentId === studentId)
            .map(submission => {
              const assignment = assignments.find(a => a.id === submission.assignmentId);
              return (
                <div key={submission.id} className="submission-card">
                  <h3>{assignment?.title}</h3>
                  <div className="submission-details">
                    <p>Fayl: {submission.fileName}</p>
                    <p>Yuborilgan: {submission.submittedAt}</p>
                    <span className={`status ${submission.status}`}>
                      {submission.status === 'submitted' ? 'Tekshirilmoqda' : 'Baholangan'}
                    </span>
                  </div>
                  {submission.grade && (
                    <div className="grade-section">
                      <h4>Baho: {submission.grade}</h4>
                      {submission.feedback && <p>Izoh: {submission.feedback}</p>}
                    </div>
                  )}
                </div>
              );
            })
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;