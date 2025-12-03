import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutShell } from './components/layout/LayoutShell.jsx';
import { LandingPage } from './pages/LandingPage.jsx';
import { HooksDashboard } from './pages/HooksDashboard.jsx';
import { ContextDemoPage } from './pages/ContextDemoPage.jsx';

export default function App() {
    return (
        <LayoutShell>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/dashboard" element={<HooksDashboard />} />
                <Route path="/context" element={<ContextDemoPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </LayoutShell>
    );
}
