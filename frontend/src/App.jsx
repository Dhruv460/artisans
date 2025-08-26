import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from './context/authContext';

// Layout Components
import Header from './components/layout/header';
import Footer from './components/layout/footer';

// Auth Components
import LoginPage from './components/auth/login';
import ProtectedRoute from './components/auth/protectedRoute';
import ProfileCompletion from './components/profile/profileCompeletion';

// Placeholder components (to be implemented later)
const Dashboard = () => (
  <div className="min-h-screen bg-neutral-light p-8">
    <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <p>Welcome to CraftConnect! Your dashboard is under construction.</p>
    </div>
  </div>
);

const HomePage = () => (
  <div className="min-h-screen bg-neutral-light">
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-6">Welcome to CraftConnect</h1>
      <p className="text-lg mb-8">Connecting Indian Artisans to Global Markets</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">For Artisans</h2>
          <p>Showcase your craft and reach customers worldwide</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">For Buyers</h2>
          <p>Discover authentic handcrafted items with cultural significance</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">For Culture</h2>
          <p>Preserving traditional crafts and supporting local communities</p>
        </div>
      </div>
    </div>
  </div>
);

const AboutPage = () => <div>About Page</div>;

function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <AuthProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                {/* Public routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/about" element={<AboutPage />} />
                
                {/* Profile completion route (protected but doesn't require completed profile) */}
                <Route element={<ProtectedRoute requireCompleteProfile={false} />}>
                  <Route path="/profile/complete" element={<ProfileCompletion />} />
                </Route>
                
                {/* Protected routes (require completed profile) */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/profile" element={<div>Profile Page</div>} />
                </Route>
                
                {/* Redirect for unknown routes */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;