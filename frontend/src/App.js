import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { UserProvider } from './context/UserContext';

import UserNavigation from './components/UserNavigation';
import ProtectedUserRoute from './components/ProtectedUserRoute';

// Pages
import LandingPage from './pages/LandingPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import BusinessLogin from './pages/business/Login';
import BusinessSignup from './pages/business/Signup';
import RecyclerLogin from './pages/recycler/Login';
import RecyclerSignup from './pages/recycler/Signup';
import BusinessDashboard from './pages/BusinessDashboard';
import RecyclerDashboard from './pages/RecyclerDashboard';
import ArtistDashboard from './pages/ArtistDashboard';
import Home from './pages/Home';

const theme = createTheme({
  palette: {
    primary: {
      main: '#27ae60'
    },
    secondary: {
      main: '#3498db'
    },
    background: {
      default: '#f8f9fa'
    }
  },
  typography: {
    fontFamily: "'Roboto', sans-serif"
  }
});

function AppContent() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <>
      {!isLandingPage && <UserNavigation />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<RoleSelectionPage mode="login" />} />
        <Route path="/signup" element={<RoleSelectionPage mode="signup" />} />

        {/* Business Routes */}
        <Route path="/auth/business/login" element={<BusinessLogin />} />
        <Route path="/auth/business/signup" element={<BusinessSignup />} />
        <Route
          path="/business/dashboard"
          element={
            <ProtectedUserRoute>
              <BusinessDashboard />
            </ProtectedUserRoute>
          }
        />

        {/* Recycler Routes */}
        <Route path="/auth/recycler/login" element={<RecyclerLogin />} />
        <Route path="/auth/recycler/signup" element={<RecyclerSignup />} />
        <Route
          path="/recycler/dashboard"
          element={
            <ProtectedUserRoute>
              <RecyclerDashboard />
            </ProtectedUserRoute>
          }
        />

        {/* Artist Routes */}
        <Route path="/artist" element={<ArtistDashboard />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
