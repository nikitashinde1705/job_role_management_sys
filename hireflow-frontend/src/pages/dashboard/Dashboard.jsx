import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getJobs, updateJob } from "../../services/jobService";
import { getApplications } from "../../services/applicationService";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

import {
  FaBriefcase,
  FaCheckCircle,
  FaTimesCircle,
  FaUsers,
  FaUserCheck,
  FaClock,
  FaUserTie,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const jobData = await getJobs();
    const appData = await getApplications();
    setJobs(jobData);
    setApplications(appData);
  };

  // Greeting
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning ☀️" :
    hour < 18 ? "Good Afternoon 🌤️" :
    "Good Evening 🌙";

  // Stats
  const totalJobs = jobs.length;
  const activeJobs = jobs.filter(j => j.isActive).length;
  const inactiveJobs = jobs.filter(j => !j.isActive).length;

  const totalApplications = applications.length;
  const todayApplications = applications.filter(
    app => new Date(app.createdAt).toDateString() === new Date().toDateString()
  ).length;

  const hired = applications.filter(a => a.status === "hired").length;
  const shortlisted = applications.filter(a => a.status === "shortlisted").length;

  // Trend Data
  const trendData = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);

    return {
      name: d.getDate(),
      applications: applications.filter(
        a => new Date(a.createdAt).toDateString() === d.toDateString()
      ).length,
    };
  }).reverse();

  const peak = trendData.reduce((a, b) =>
    b.applications > a.applications ? b : a,
    trendData[0]
  );

  // Pie
  const pieData = [
    { name: "Hired", value: hired },
    { name: "Shortlisted", value: shortlisted },
    { name: "Others", value: totalApplications - hired - shortlisted },
  ];

  const COLORS = ["#22c55e", "#6366f1", "#f97316"];

  const toggleStatus = async (job) => {
    await updateJob(job._id, { isActive: !job.isActive });
    toast.success("Status updated");

    setJobs(prev =>
      prev.map(j =>
        j._id === job._id ? { ...j, isActive: !j.isActive } : j
      )
    );
  };

  const recentJobs = [...jobs]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <DashboardLayout>
      <div className="content" style={{ paddingTop: 10 }}>

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
          <div>
            <h4 className="fw-bold mb-1">Dashboard</h4>
            <small className="text-muted">{greeting}</small>
          </div>

          <div className="d-flex gap-2 mt-2 mt-md-0">
            <button className="btn btn-light btn-sm shadow-sm action-btn">
              View Site
            </button>
            <button className="btn btn-primary btn-sm shadow-sm action-btn">
              + Add Job
            </button>
          </div>
        </div>

        {/* STATS */}
        <div className="row g-2 mb-3">
          {[
            { title: "Jobs", value: totalJobs, color: "#6366f1" },
            { title: "Active", value: activeJobs, color: "#22c55e" },
            { title: "Inactive", value: inactiveJobs, color: "#ef4444" },
            { title: "Applications", value: totalApplications, color: "#0ea5e9" },
            { title: "Today", value: todayApplications, color: "#f59e0b" },
            { title: "Hired", value: hired, color: "#10b981" },
          ].map((c, i) => (
            <div key={i} className="col-6 col-md-4 col-lg-2">
              <motion.div
                whileHover={{ y: -4 }}
                className="p-2 text-white rounded shadow-sm stat-card"
                style={{
                  background: `linear-gradient(135deg, ${c.color}, #00000020)`
                }}
              >
                <small>{c.title}</small>
                <h6 className="fw-bold mb-0">{c.value}</h6>
              </motion.div>
            </div>
          ))}
        </div>

        {/* CHART */}
        <div className="row g-3">
          <div className="col-md-8">
            <div className="card p-3 shadow-sm border-0 chart-card">

              <div className="d-flex justify-content-between mb-2">
                <div>
                  <h5 className="fw-bold mb-0">{totalApplications}</h5>
                  <small className="text-muted">Applications</small>
                </div>
                <span className="text-success fw-bold">+12%</span>
              </div>

              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={trendData}>
                  <XAxis dataKey="name" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="applications"
                    stroke="#6366f1"
                    fill="url(#grad)"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <defs>
                    <linearGradient id="grad">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>

              <small className="text-muted">
                Peak: {peak.applications}
              </small>

            </div>
          </div>

          {/* PIE */}
          <div className="col-md-4">
            <div className="card p-3 shadow-sm border-0 chart-card">

              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" innerRadius={50}>
                    {pieData.map((e, i) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle">
                    {totalApplications}
                  </text>
                </PieChart>
              </ResponsiveContainer>

              <div className="small mt-2">
                <div className="d-flex justify-content-between"><span><FaUserTie /> Hired</span><b>{hired}</b></div>
                <div className="d-flex justify-content-between"><span><FaCheck /> Shortlisted</span><b>{shortlisted}</b></div>
                <div className="d-flex justify-content-between"><span><FaTimes /> Others</span><b>{totalApplications - hired - shortlisted}</b></div>
              </div>

            </div>
          </div>
        </div>

        {/* JOBS */}
        <div className="mt-3">
          <h6 className="fw-bold">Recent Jobs</h6>

          <div className="row g-2">
            {recentJobs.map(job => (
              <div key={job._id} className="col-md-3 col-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="card p-2 shadow-sm border-0 job-card"
                >
                  <div className="d-flex justify-content-between">
                    <small className="fw-bold">{job.jobTitle}</small>
                    <span className={`badge ${job.isActive ? "bg-success" : "bg-secondary"}`}>
                      {job.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <small className="text-muted">
                    {job.department}
                  </small>

                  <small>💰 {job.salaryRange}</small>

                  <small className="text-muted">
                    <FaClock />{" "}
                    {job.deadlineDate
                      ? new Date(job.deadlineDate).toDateString()
                      : "No deadline"}
                  </small>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;