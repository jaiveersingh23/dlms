import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import LabDashboard from './pages/LabDashboard';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Navigate to="/auth" replace />} />
                    <Route path="/auth" element={<AuthPage />} />

                    <Route element={<ProtectedRoute allowedRoles={['LAB_TECH', 'ADMIN']} />}>
                        <Route path="/dashboard/lab" element={<LabDashboard />} />
                    </Route>

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/auth" replace />} />
                </Routes>
            </Layout>
        </Router>
    );
}

export default App;
