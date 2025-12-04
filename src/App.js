import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import MusicEncrypt from './pages/MusicEncrypt';
import MusicDecrypt from './pages/MusicDecrypt';
import ImageEncrypt from './pages/ImageEncrypt';
import ImageDecrypt from './pages/ImageDecrypt';
import Gallery from './pages/Gallery';
import Settings from './pages/Settings';
import './styles/App.css';
import './styles/Pages.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }
  
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function AppContent() {
  const { isAuthenticated } = useAuth();

  const halloweenBgStyle = {
    backgroundImage: `url(${process.env.PUBLIC_URL}/assets/halloween-bg.jpg)`
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Login Route - No Header */}
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/" replace /> : <Login />
            } 
          />

          {/* Protected Routes - With Header and Background */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <Home />
                  </main>
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/music-encrypt"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <MusicEncrypt />
                  </main>
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/music-decrypt"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <MusicDecrypt />
                  </main>
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/image-encrypt"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <ImageEncrypt />
                  </main>
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/image-decrypt"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <ImageDecrypt />
                  </main>
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/gallery"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <Gallery />
                  </main>
                </>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <>
                  <div className="halloween-bg-persistent" style={halloweenBgStyle}></div>
                  <Header />
                  <main className="main-content">
                    <Settings />
                  </main>
                </>
              </ProtectedRoute>
            }
          />

          {/* Catch all - redirect based on auth status */}
          <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} replace />} />
        </Routes>

        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'rgba(45, 45, 45, 0.95)',
              color: '#f5f5f5',
              border: '1px solid #ff6b35',
            },
          }}
        />
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;