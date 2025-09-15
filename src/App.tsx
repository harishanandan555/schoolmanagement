import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AppLayout } from './components/Layout/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Pricing } from './pages/Pricing';
import { MockDataViewer } from './components/MockDataViewer';
import { Students } from './pages/Students';
import { IEPs } from './pages/IEPs';
import { Messages } from './pages/Messages';
import { Learning } from './pages/Learning';
import { Resources } from './pages/Resources';
import { Calendar } from './pages/Calendar';
import { Therapy } from './pages/Therapy';
import { AssistiveTech } from './pages/AssistiveTech';
import { Medical } from './pages/Medical';
import { Funding } from './pages/Funding';
import { Analytics } from './pages/Analytics';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { Schools } from './pages/Schools';
import { Transportation } from './pages/Transportation';
import { Emergency } from './pages/Emergency';
import { Training } from './pages/Training';
import { Volunteers } from './pages/Volunteers';
import { Equipment } from './pages/Equipment';

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/mock-data" element={<MockDataViewer />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/students" 
              element={
                <ProtectedRoute>
                  <Students />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/ieps" 
              element={
                <ProtectedRoute>
                  <IEPs />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/messages" 
              element={
                <ProtectedRoute>
                  <Messages />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/learning" 
              element={
                <ProtectedRoute>
                  <Learning />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/resources" 
              element={
                <ProtectedRoute>
                  <Resources />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/calendar" 
              element={
                <ProtectedRoute>
                  <Calendar />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/therapy" 
              element={
                <ProtectedRoute>
                  <Therapy />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/assistive-tech" 
              element={
                <ProtectedRoute>
                  <AssistiveTech />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/medical" 
              element={
                <ProtectedRoute>
                  <Medical />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/funding" 
              element={
                <ProtectedRoute>
                  <Funding />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/analytics" 
              element={
                <ProtectedRoute>
                  <Analytics />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/schools" 
              element={
                <ProtectedRoute>
                  <Schools />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/transportation" 
              element={
                <ProtectedRoute>
                  <Transportation />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/emergency" 
              element={
                <ProtectedRoute>
                  <Emergency />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/training" 
              element={
                <ProtectedRoute>
                  <Training />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/volunteers" 
              element={
                <ProtectedRoute>
                  <Volunteers />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/equipment" 
              element={
                <ProtectedRoute>
                  <Equipment />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </AppLayout>
      </Router>
    </AuthProvider>
  );
}

export default App;