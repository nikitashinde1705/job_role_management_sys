import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Careers from "../pages/Careers";
import Login from "../pages/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import Jobs from "../pages/dashboard/Jobs";
import JobDetails from "../pages/JobDetails";
import Applications from "../pages/dashboard/Applications";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/job/:id" element={<JobDetails />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

        <Route path="/admin/dashboard" element={<Dashboard />} />

        {/* Job Management */}
        <Route path="/admin/jobs" element={<Jobs />} />

        {/* Add Job (Optional separate page) */}
        <Route path="/admin/add-job" element={<Jobs />} />

        <Route path="/admin/applications" element={<Applications />} />


        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;