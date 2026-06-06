import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Pages
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import CourseLearn from './pages/CourseLearn';
import Dashboard from './pages/Dashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MyCourses from './pages/MyCourses';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Protected Route Guard
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 antialiased">
            {/* Global Navigation */}
            <Navbar />

            {/* Main Application Body Viewports */}
            <main className="flex-grow">
              <Routes>
                {/* Public Paths */}
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/course/:courseId" element={<CourseDetail />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Student Dashboard (Protected) */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute allowedRoles={['student']}>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Student Enrolled Courses (Protected) */}
                <Route
                  path="/my-courses"
                  element={
                    <ProtectedRoute allowedRoles={['student']}>
                      <MyCourses />
                    </ProtectedRoute>
                  }
                />

                {/* Instructor Dashboard (Protected) */}
                <Route
                  path="/instructor"
                  element={
                    <ProtectedRoute allowedRoles={['instructor']}>
                      <InstructorDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Control Dashboard (Protected) */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                {/* Profile Settings (Protected, all roles can access) */}
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                {/* Split Classroom View (Protected, all roles can access) */}
                <Route
                  path="/learn/:courseId"
                  element={
                    <ProtectedRoute>
                      <CourseLearn />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Global Footer */}
            <Footer />

            {/* Floating Toast Alerts system */}
            <Toast />
          </div>
        </BrowserRouter>
      </CourseProvider>
    </AuthProvider>
  );
}

export default App;
