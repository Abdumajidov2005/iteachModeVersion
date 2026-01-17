import React, { useState } from "react";
import { users, assignments, submissions, ROLES } from "../../services/data";
import "./Reports.css";

function Reports() {
  const [activeReport, setActiveReport] = useState("overview");

  const getOverviewStats = () => {
    const totalUsers = users.length;
    const totalTeachers = users.filter(u => u.role === ROLES.TEACHER).length;
    const totalStudents = users.filter(u => u.role === ROLES.STUDENT).length;
    const totalAssignments = assignments.length;
    const totalSubmissions = submissions.length;
    const gradedSubmissions = submissions.filter(s => s.status === 'graded').length;
    const pendingSubmissions = submissions.filter(s => s.status === 'submitted').length;

    return {
      totalUsers,
      totalTeachers,
      totalStudents,
      totalAssignments,
      totalSubmissions,
      gradedSubmissions,
      pendingSubmissions,
      gradingRate: totalSubmissions > 0 ? ((gradedSubmissions / totalSubmissions) * 100).toFixed(1) : 0
    };
  };

  const getTeacherStats = () => {
    return users
      .filter(u => u.role === ROLES.TEACHER)
      .map(teacher => {
        const teacherAssignments = assignments.filter(a => a.teacherId === teacher.id);
        const teacherSubmissions = submissions.filter(s => 
          teacherAssignments.some(a => a.id === s.assignmentId)
        );
        const gradedByTeacher = teacherSubmissions.filter(s => s.status === 'graded');

        return {
          ...teacher,
          assignmentsCount: teacherAssignments.length,
          submissionsCount: teacherSubmissions.length,
          gradedCount: gradedByTeacher.length,
          gradingRate: teacherSubmissions.length > 0 ? 
            ((gradedByTeacher.length / teacherSubmissions.length) * 100).toFixed(1) : 0
        };
      });
  };

  const getStudentStats = () => {
    return users
      .filter(u => u.role === ROLES.STUDENT)
      .map(student => {
        const studentSubmissions = submissions.filter(s => s.studentId === student.id);
        const gradedSubmissions = studentSubmissions.filter(s => s.status === 'graded');
        const averageGrade = gradedSubmissions.length > 0 ? 
          (gradedSubmissions.reduce((sum, s) => sum + parseInt(s.grade || 0), 0) / gradedSubmissions.length).toFixed(1) : 0;

        return {
          ...student,
          submissionsCount: studentSubmissions.length,
          gradedCount: gradedSubmissions.length,
          averageGrade,
          completionRate: assignments.length > 0 ? 
            ((studentSubmissions.length / assignments.length) * 100).toFixed(1) : 0
        };
      });
  };

  const getAssignmentStats = () => {
    return assignments.map(assignment => {
      const assignmentSubmissions = submissions.filter(s => s.assignmentId === assignment.id);
      const gradedSubmissions = assignmentSubmissions.filter(s => s.status === 'graded');
      const averageGrade = gradedSubmissions.length > 0 ? 
        (gradedSubmissions.reduce((sum, s) => sum + parseInt(s.grade || 0), 0) / gradedSubmissions.length).toFixed(1) : 0;

      return {
        ...assignment,
        submissionsCount: assignmentSubmissions.length,
        gradedCount: gradedSubmissions.length,
        averageGrade,
        submissionRate: users.filter(u => u.role === ROLES.STUDENT).length > 0 ? 
          ((assignmentSubmissions.length / users.filter(u => u.role === ROLES.STUDENT).length) * 100).toFixed(1) : 0
      };
    });
  };

  const stats = getOverviewStats();
  const teacherStats = getTeacherStats();
  const studentStats = getStudentStats();
  const assignmentStats = getAssignmentStats();

  return (
    <div className="reports">
      <h1>Hisobotlar va Statistika</h1>

      <div className="report-tabs">
        <button 
          className={`tab-btn ${activeReport === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveReport('overview')}
        >
          Umumiy ko'rsatkichlar
        </button>
        <button 
          className={`tab-btn ${activeReport === 'teachers' ? 'active' : ''}`}
          onClick={() => setActiveReport('teachers')}
        >
          Ustozlar statistikasi
        </button>
        <button 
          className={`tab-btn ${activeReport === 'students' ? 'active' : ''}`}
          onClick={() => setActiveReport('students')}
        >
          Talabalar statistikasi
        </button>
        <button 
          className={`tab-btn ${activeReport === 'assignments' ? 'active' : ''}`}
          onClick={() => setActiveReport('assignments')}
        >
          Vazifalar statistikasi
        </button>
      </div>

      <div className="report-content">
        {activeReport === 'overview' && (
          <div className="overview-report">
            <div className="stats-grid">
              <div className="stat-card primary">
                <h3>Jami foydalanuvchilar</h3>
                <div className="stat-number">{stats.totalUsers}</div>
              </div>
              <div className="stat-card success">
                <h3>Ustozlar</h3>
                <div className="stat-number">{stats.totalTeachers}</div>
              </div>
              <div className="stat-card info">
                <h3>Talabalar</h3>
                <div className="stat-number">{stats.totalStudents}</div>
              </div>
              <div className="stat-card warning">
                <h3>Jami vazifalar</h3>
                <div className="stat-number">{stats.totalAssignments}</div>
              </div>
              <div className="stat-card secondary">
                <h3>Yuborilgan ishlar</h3>
                <div className="stat-number">{stats.totalSubmissions}</div>
              </div>
              <div className="stat-card success">
                <h3>Baholangan ishlar</h3>
                <div className="stat-number">{stats.gradedSubmissions}</div>
              </div>
              <div className="stat-card danger">
                <h3>Kutilayotgan ishlar</h3>
                <div className="stat-number">{stats.pendingSubmissions}</div>
              </div>
              <div className="stat-card primary">
                <h3>Baholash foizi</h3>
                <div className="stat-number">{stats.gradingRate}%</div>
              </div>
            </div>
          </div>
        )}

        {activeReport === 'teachers' && (
          <div className="teachers-report">
            <h2>Ustozlar faoliyati</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Ustoz</th>
                    <th>Vazifalar soni</th>
                    <th>Yuborilgan ishlar</th>
                    <th>Baholangan ishlar</th>
                    <th>Baholash foizi</th>
                  </tr>
                </thead>
                <tbody>
                  {teacherStats.map(teacher => (
                    <tr key={teacher.id}>
                      <td>{teacher.name}</td>
                      <td>{teacher.assignmentsCount}</td>
                      <td>{teacher.submissionsCount}</td>
                      <td>{teacher.gradedCount}</td>
                      <td>
                        <span className={`percentage ${teacher.gradingRate >= 80 ? 'high' : teacher.gradingRate >= 50 ? 'medium' : 'low'}`}>
                          {teacher.gradingRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeReport === 'students' && (
          <div className="students-report">
            <h2>Talabalar faoliyati</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Talaba</th>
                    <th>Yuborgan ishlar</th>
                    <th>Baholangan ishlar</th>
                    <th>O'rtacha baho</th>
                    <th>Bajarish foizi</th>
                  </tr>
                </thead>
                <tbody>
                  {studentStats.map(student => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.submissionsCount}</td>
                      <td>{student.gradedCount}</td>
                      <td>
                        <span className={`grade ${student.averageGrade >= 80 ? 'excellent' : student.averageGrade >= 60 ? 'good' : 'poor'}`}>
                          {student.averageGrade || 'N/A'}
                        </span>
                      </td>
                      <td>
                        <span className={`percentage ${student.completionRate >= 80 ? 'high' : student.completionRate >= 50 ? 'medium' : 'low'}`}>
                          {student.completionRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeReport === 'assignments' && (
          <div className="assignments-report">
            <h2>Vazifalar statistikasi</h2>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Vazifa</th>
                    <th>Ustoz</th>
                    <th>Yuborilgan</th>
                    <th>Baholangan</th>
                    <th>O'rtacha baho</th>
                    <th>Yuborish foizi</th>
                  </tr>
                </thead>
                <tbody>
                  {assignmentStats.map(assignment => (
                    <tr key={assignment.id}>
                      <td>{assignment.title}</td>
                      <td>{assignment.teacherName}</td>
                      <td>{assignment.submissionsCount}</td>
                      <td>{assignment.gradedCount}</td>
                      <td>
                        <span className={`grade ${assignment.averageGrade >= 80 ? 'excellent' : assignment.averageGrade >= 60 ? 'good' : 'poor'}`}>
                          {assignment.averageGrade || 'N/A'}
                        </span>
                      </td>
                      <td>
                        <span className={`percentage ${assignment.submissionRate >= 80 ? 'high' : assignment.submissionRate >= 50 ? 'medium' : 'low'}`}>
                          {assignment.submissionRate}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;