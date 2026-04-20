import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { GroupProvider } from './context/GroupContext';
import { useAuth } from './hooks/useAuth';
import Sidebar from './components/Sidebar';

// Lazy loading route pages
const Auth = lazy(() => import('./pages/Auth'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const MealPlanner = lazy(() => import('./pages/MealPlanner'));
const SpendTracker = lazy(() => import('./pages/SpendTracker'));
const DaySkeleton = lazy(() => import('./pages/DaySkeleton'));
const WorkoutLog = lazy(() => import('./pages/WorkoutLog'));
const MonthRecap = lazy(() => import('./pages/MonthRecap'));

// ProtectedRoute verifies session and wraps content with the Sidebar layout
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/auth" replace />;
  return <Sidebar>{children}</Sidebar>;
}

export default function App() {
  return (
    <AuthProvider>
      <GroupProvider>
        <BrowserRouter>
          <Suspense fallback={
            <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center font-display text-2xl text-[#1F3D2B] tracking-wide delay-300">
              Loading Roster...
            </div>
          }>
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/planner" element={<ProtectedRoute><MealPlanner /></ProtectedRoute>} />
              <Route path="/spend" element={<ProtectedRoute><SpendTracker /></ProtectedRoute>} />
              <Route path="/skeleton" element={<ProtectedRoute><DaySkeleton /></ProtectedRoute>} />
              <Route path="/workout" element={<ProtectedRoute><WorkoutLog /></ProtectedRoute>} />
              <Route path="/recap" element={<ProtectedRoute><MonthRecap /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </GroupProvider>
    </AuthProvider>
  );
}
