// App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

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

// SESSION FUNCTIONS
function getSessionUser() {
  const user = sessionStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

// PROTECTED ROUTE WRAPPER
function PrivateRoute({ children }) {
  const user = getSessionUser();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
 const [currentUser, setCurrentUser] = useState(getSessionUser());

 // Called after successful login
 function handleLogin(userData) {
   sessionStorage.setItem("user", JSON.stringify(userData));
   setCurrentUser(userData);
 }

 return (
<Router>
 <div className="d-flex flex-column min-vh-100">
  <AppNavbar currentUser={currentUser} setCurrentUser={setCurrentUser} />

 <Routes>
  {/* PUBLIC PAGES */}
  <Route path="/" element={<HomePage />} />
  <Route path="/about" element={<About />} />
  <Route path="/services" element={<Services />} />
  <Route path="/contact" element={<Contact />} />

  {/* AUTH */}
  <Route path="/login" element={<Login onLogin={handleLogin} />} />
  <Route path="/register" element={<Register />} />

  {/* USER PROTECTED */}
  <Route path="/home" element={
    <PrivateRoute>
     <HomePage />
    </PrivateRoute>
  } />

  {/* ADMIN PROTECTED */}
  <Route path="/dashboard" element={
    <PrivateRoute>
     <Dashboard />
    </PrivateRoute>
  } />

  {/* BLOG POST VIEW */}
  <Route path="/post/:id" element={<BlogPost />} />

  {/* ADMIN POST MANAGEMENT */}
  <Route path="/admin/post" element={
    <PrivateRoute>
     <AdminPost />
    </PrivateRoute>
  } />

  {/* FALLBACK */}
  <Route path="*" element={<Navigate to="/" replace />} />
 </Routes>

         <Footer />
        </div>
      </Router>
    );
}