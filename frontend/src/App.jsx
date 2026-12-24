import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Terms from "./pages/Terms";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./context/AuthProvider";
import GuestRoute from "./routes/GuestRoute";
import RoleRoute from "./routes/RoleRoute";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import EmployerJobs from "./pages/EmployerJobs";
import EmployerApplications from "./pages/EmployerApplications";
import AdminUsers from "./pages/AdminUsers";
import AdminCategories from "./pages/AdminCategories";
import Forbidden from "./pages/Forbidden";
import AdminJobs from "./pages/AdminJobs";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route element={<GuestRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </Route>
              <Route path="/terms" element={<Terms />} />
              <Route path="/forbidden" element={<Forbidden />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route element={<RoleRoute allowedRoles={["job_seeker"]} />}>
                  <Route path="/applications/mine" element={<MyApplications />} />
                </Route>
                <Route element={<RoleRoute allowedRoles={["employer"]} />}>
                  <Route path="/employer/jobs" element={<EmployerJobs />} />
                  <Route path="/employer/applications" element={<EmployerApplications />} />
                </Route>
                <Route element={<RoleRoute allowedRoles={["admin"]} />}>
                  <Route path="/admin/jobs" element={<AdminJobs />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                  <Route path="/admin/categories" element={<AdminCategories />} />
                </Route>
              </Route>
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
