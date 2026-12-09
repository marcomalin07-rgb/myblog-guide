
import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

// Existing components
import AppNavbar from './components/AppNavbar.js';
import HomePage from './components/HomePage.js';
import About from './components/About.js';
import Services from './components/Services.js';
import Contact from './components/Contact.js';
import Login from './components/Login.js';
import Register from './components/Register.js';
import Dashboard from './components/Dashboard.js';
import Footer from './components/Footer.js';
import BlogPost from './components/BlogPost.js';
import AdminPost from './components/AdminPost.js';

// New admin pages
import AdminDashboard from './pages/admin/AdminDashboard.js';
import AdminPostEdit from './pages/admin/AdminPostEdit.js';
import AdminPostList from './pages/admin/AdminPostList.js';
import CreatePostPage from './pages/admin/CreatePostPage.js';

// SESSION FUNCTION
function getSessionUser() {
  try {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    sessionStorage.removeItem('user');
    return null;
  }
}

// USER PROTECTED ROUTE
function PrivateRoute({ children, currentUser }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// ADMIN PROTECTED ROUTE
function AdminRoute({ children, currentUser }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(getSessionUser());

  // Called after successful login
  function handleLogin(userData) {
    sessionStorage.setItem('user', JSON.stringify(userData));
    setCurrentUser(userData);
  }

  // Logout function
  function handleLogout() {
    sessionStorage.removeItem('user');
    setCurrentUser(null);
  }

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">

        <AppNavbar
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
        />

        <Routes>

          {/* PUBLIC PAGES */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* AUTHENTICATION */}
          <Route
            path="/login"
            element={<Login onLogin={handleLogin} />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* USER PROTECTED PAGES */}
          <Route
            path="/home"
            element={
              <PrivateRoute currentUser={currentUser}>
                <HomePage />
              </PrivateRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute currentUser={currentUser}>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* BLOG POST */}
          <Route path="/post/:id" element={<BlogPost />} />

          {/* EXISTING ADMIN POST PAGE */}
          <Route
            path="/admin/post"
            element={
              <AdminRoute currentUser={currentUser}>
                <AdminPost />
              </AdminRoute>
            }
          />

          {/* NEW ADMIN PAGES */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute currentUser={currentUser}>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/posts/list"
            element={
              <AdminRoute currentUser={currentUser}>
                <AdminPostList />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/post/create"
            element={
              <AdminRoute currentUser={currentUser}>
                <CreatePostPage />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/post/edit/:id"
            element={
              <AdminRoute currentUser={currentUser}>
                <AdminPostEdit />
              </AdminRoute>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>

        <Footer />

      </div>
    </Router>
  );
}