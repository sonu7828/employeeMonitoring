import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { TimeTracking } from './pages/TimeTracking';
import { ActivityMonitoring } from './pages/ActivityMonitoring';
import { ScreenshotMonitoring } from './pages/ScreenshotMonitoring';
import { EmployeeManagement } from './pages/EmployeeManagement';
import { Settings } from './pages/Settings';
import { Attendance } from './pages/Attendance';
import { LocationTracking } from './pages/LocationTracking';
import { TasksProjects } from './pages/TasksProjects';
import { Reports } from './pages/Reports';
import { Payroll } from './pages/Payroll';
import { Alerts } from './pages/Alerts';
import { Compliance } from './pages/Compliance';

// Placeholder common for all pages until they are implemented
const Placeholder = ({ name }) => (
    <div className="flex flex-col items-center justify-center p-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">{name} Page</h2>
        <p className="text-slate-500">This module is part of the implementation plan and will be ready soon.</p>
    </div>
);

function App() {
    return (
        <Router>
            <DashboardLayout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/time-tracking" element={<TimeTracking />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/activity" element={<ActivityMonitoring />} />
                    <Route path="/screenshots" element={<ScreenshotMonitoring />} />
                    <Route path="/location" element={<LocationTracking />} />
                    <Route path="/tasks" element={<TasksProjects />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/payroll" element={<Payroll />} />
                    <Route path="/alerts" element={<Alerts />} />
                    <Route path="/employees" element={<EmployeeManagement />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/compliance" element={<Compliance />} />
                </Routes>
            </DashboardLayout>
        </Router>
    );
}

export default App;
