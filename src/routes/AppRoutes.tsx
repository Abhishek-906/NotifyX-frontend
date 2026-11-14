import { BrowserRouter, Route, Navigate, Routes } from "react-router-dom";
import ProtectedRoute from "../utils/ProtectedRoute";

import MainLayout from "../layouts/MainLayout";
import { getCurrentUser } from "../utils/auth";
import LoginPage from '../pages/LoginPage';
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";
import ManagementPage from "../modules/management/pages/ManagementPage";
import NotificationsPage from "../pages/NotificationPage";
import ActivityLogPage from "../pages/ActivityLogPage";

function AppRoutes() {
  const loggendInUser = getCurrentUser();

  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected App Routes */}
        <Route path="/" element={<ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/management" element={
            loggendInUser?.role === "SUPERADMIN" ||
              loggendInUser?.role === "ADMIN" ?
              <ManagementPage /> : <Navigate to="/dashboard" replace />
          } />
          <Route path="/notification" element={<NotificationsPage />} />
          <Route path="/activityLog" element={
            loggendInUser?.role === "SUPERADMIN" ||
              loggendInUser?.role === "ADMIN"
              ? <ActivityLogPage />
              : <Navigate to="/dashboard" replace />
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  )
};
export default AppRoutes;