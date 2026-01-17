import React, { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "../dashboard/Dashboard";
import Leaderboard from "../leaderboard/Leaderboard";
import Navbar from "../../components/navbar/Navbar";
// import Footer from "../../components/footer/Footer";
import Login from "../login/Login";
import { ROLES } from "../../services/data";
import ProtectedRoute from "../../components/protectedRoute/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import Sidebar from "../../components/sidebar/Sidebar";
import TeacherDashboard from "../teacher/TeacherDashboard";
import StudentDashboard from "../student/StudentDashboard";
import AdminPanel from "../admin/AdminPanel";
import GradeSubmissions from "../teacher/GradeSubmissions";
import UserManagement from "../admin/UserManagement";
import Reports from "../admin/Reports";
import Profile from "../profile/Profile";

function RouterDom() {
  const [role, setRole] = useState(null);

  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={1000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="main_panel">
        {role && <Sidebar role={role} />}
        <div className="panel_body">
          {role && <Navbar role={role} setRole={setRole} />}
          <Routes>
            {/* PUBLIC */}
            <Route
              path="/login"
              element={<Login role={role} setRole={setRole} />}
            />

            {/* PROTECTED */}
            <Route
              path="/"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.ADMIN, ROLES.MANAGER]}
                >
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.ADMIN]}
                >
                  <AdminPanel />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/users"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.ADMIN]}
                >
                  <UserManagement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.ADMIN]}
                >
                  <Reports />
                </ProtectedRoute>
              }
            />

            <Route
              path="/teacher/dashboard"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.TEACHER]}
                >
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/teacher/grade"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.TEACHER]}
                >
                  <GradeSubmissions />
                </ProtectedRoute>
              }
            />

            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.STUDENT]}
                >
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.ADMIN, ROLES.MANAGER, ROLES.TEACHER, ROLES.STUDENT]}
                >
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/leaderboard"
              element={
                <ProtectedRoute
                  role={role}
                  allow={[ROLES.ADMIN, ROLES.MANAGER, ROLES.TEACHER]}
                >
                  <Leaderboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
        {/* {role && <Footer />} */}
      </div>
    </BrowserRouter>
  );
}

export default RouterDom;
