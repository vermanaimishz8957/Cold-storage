import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import './i18n';

// Pages
import FarmerLogin from './pages/FarmerLogin';
import Dashboard from './pages/Dashboard';
import ColdStorageMap from './pages/ColdStorageMap';
import BookingFlow from './pages/BookingFlow';
import MyStock from './pages/MyStock';
import SellStock from './pages/SellStock';
import OwnerDashboard from './pages/OwnerDashboard';
import StyleGuide from './pages/StyleGuide';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Auth */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<FarmerLogin />} />
          
          {/* Farmer Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/map" element={<ColdStorageMap />} />
          <Route path="/booking" element={<BookingFlow />} />
          <Route path="/stock" element={<MyStock />} />
          <Route path="/sell" element={<SellStock />} />
          
          {/* Owner Routes */}
          <Route path="/owner" element={<OwnerDashboard />} />
          
          {/* Dev Tools */}
          <Route path="/styleguide" element={<StyleGuide />} />
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
