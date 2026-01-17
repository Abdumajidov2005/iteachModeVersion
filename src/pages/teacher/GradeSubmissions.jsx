import React, { useState } from "react";
import { submissions, assignments, gradeSubmission } from "../../services/data";
import "./GradeSubmissions.css";
import { toast } from "react-toastify";

function GradeSubmissions() {
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [grade, setGrade] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleGradeSubmission = (e) => {
    e.preventDefault();
    if (!grade || !feedback) {
      toast.error("Baho va izohni kiriting!");
      return;
    }

    gradeSubmission(selectedSubmission.id, grade, feedback);
    toast.success("Baho muvaffaqiyatli berildi!");
    setSelectedSubmission(null);
    setGrade("");
    setFeedback("");
  };

  const ungraded = submissions.filter(s => s.status === 'submitted');

  return (
    <div className="grade-submissions">
      <h1>Ishlarni baholash</h1>
      
      <div className="submissions-grid">
        <div className="submissions-list">
          <h2>Baholanmagan ishlar ({ungraded.length})</h2>
          {ungraded.length === 0 ? (
            <p>Barcha ishlar baholangan</p>
          ) : (
            ungraded.map(submission => {
              const assignment = assignments.find(a => a.id === submission.assignmentId);
              return (
                <div 
                  key={submission.id} 
                  className={`submission-card ${selectedSubmission?.id === submission.id ? 'selected' : ''}`}
                  onClick={() => setSelectedSubmission(submission)}
                >
                  <h3>{assignment?.title}</h3>
                  <p><strong>Talaba:</strong> {submission.studentName}</p>
                  <p><strong>Fayl:</strong> {submission.fileName}</p>
                  <p><strong>Yuborilgan:</strong> {submission.submittedAt}</p>
                  <button className="view-btn">Ko'rish</button>
                </div>
              );
            })
          )}
        </div>

        <div className="grading-panel">
          {selectedSubmission ? (
            <div className="grade-form">
              <h2>Baholash</h2>
              <div className="submission-info">
                <h3>{assignments.find(a => a.id === selectedSubmission.assignmentId)?.title}</h3>
                <p><strong>Talaba:</strong> {selectedSubmission.studentName}</p>
                <p><strong>Fayl:</strong> {selectedSubmission.fileName}</p>
              </div>
              
              <form onSubmit={handleGradeSubmission}>
                <div className="form-group">
                  <label>Baho (0-100):</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    placeholder="Bahoni kiriting..."
                  />
                </div>
                
                <div className="form-group">
                  <label>Izoh:</label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Izoh yozing..."
                    rows="6"
                  />
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="grade-btn">Baho berish</button>
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => setSelectedSubmission(null)}
                  >
                    Bekor qilish
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="no-selection">
              <p>Baholash uchun ishni tanlang</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GradeSubmissions;