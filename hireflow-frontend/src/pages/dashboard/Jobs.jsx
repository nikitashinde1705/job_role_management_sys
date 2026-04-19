import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getJobs,
  deleteJob,
  updateJob,
} from "../../services/jobService";
import { toast } from "react-toastify";
import {
  FaEdit,
  FaTrash,
  FaTh,
  FaList,
  FaBriefcase,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
} from "react-icons/fa";
import JobModal from "../../components/JobModal";
import { motion } from "framer-motion";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [view, setView] = useState("table");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editJob, setEditJob] = useState(null);

  // 🔥 DELETE MODAL STATE
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await getJobs();
      setJobs(data);
    } catch {
      toast.error("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.jobTitle.toLowerCase().includes(search.toLowerCase())
  );

  const totalJobs = jobs.length;
  const activeJobs = jobs.filter(j => j.isActive).length;
  const inactiveJobs = jobs.filter(j => !j.isActive).length;

  // 🔥 CONFIRM DELETE
  const confirmDelete = async () => {
    try {
      await deleteJob(deleteId);
      toast.success("Job deleted");
      setJobs(prev => prev.filter(j => j._id !== deleteId));
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleteId(null);
    }
  };

  const toggleStatus = async (job) => {
    try {
      await updateJob(job._id, { isActive: !job.isActive });
      toast.success("Status updated");

      setJobs(prev =>
        prev.map(j =>
          j._id === job._id ? { ...j, isActive: !j.isActive } : j
        )
      );
    } catch {
      toast.error("Update failed");
    }
  };

  const openAddModal = () => {
    setEditJob(null);
    setShowModal(true);
  };

  const openEditModal = (job) => {
    setEditJob(job);
    setShowModal(true);
  };

  return (
    <DashboardLayout>
      <div className="content">

        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-3">
          <div>
            <h4 className="fw-bold mb-1">Jobs</h4>
            <small className="text-muted">
              Manage and track all job postings
            </small>
          </div>

          <button
            className="btn btn-primary shadow-sm"
            onClick={openAddModal}
          >
            + Add Job
          </button>
        </div>

        {/* STATS */}
        <div className="row g-2 mb-3">
          {[ 
            { title: "Total", value: totalJobs, color: "#6366f1" },
            { title: "Active", value: activeJobs, color: "#22c55e" },
            { title: "Inactive", value: inactiveJobs, color: "#ef4444" }
          ].map((c, i) => (
            <div key={i} className="col-6 col-md-4">
              <div
                className="p-3 text-white rounded shadow-sm"
                style={{
                  background: `linear-gradient(135deg, ${c.color}, #00000020)`
                }}
              >
                <small>{c.title}</small>
                <h5 className="fw-bold mb-0">{c.value}</h5>
              </div>
            </div>
          ))}
        </div>

        {/* SEARCH + TOGGLE */}
        <div className="d-flex justify-content-between align-items-center mb-3 gap-2">
          <div style={{ position: "relative", maxWidth: "280px", width: "100%" }}>
            <FaSearch style={{
              position: "absolute",
              top: "10px",
              left: "12px",
              color: "#888"
            }} />

            <input
              type="text"
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-control"
              style={{
                paddingLeft: "35px",
                borderRadius: "999px"
              }}
            />
          </div>

          <div className="btn-group">
            <button
              className={`btn ${view === "table" ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setView("table")}
            >
              <FaList />
            </button>

            <button
              className={`btn ${view === "card" ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setView("card")}
            >
              <FaTh />
            </button>
          </div>
        </div>

        {/* TABLE */}
        {!loading && view === "table" && (
          <div className="table-box">
            <table className="table align-middle">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Department</th>
                  <th>Level</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredJobs.map(job => (
                  <tr key={job._id}>
                    <td className="fw-semibold">{job.jobTitle}</td>
                    <td>{job.department}</td>
                    <td>{job.level}</td>
                    <td>{job.salaryRange || "-"}</td>

                    <td>
                      <span
                        onClick={() => toggleStatus(job)}
                        className={`badge ${job.isActive ? "bg-success" : "bg-secondary"}`}
                        style={{ cursor: "pointer" }}
                      >
                        {job.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => openEditModal(job)}
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => setDeleteId(job._id)}
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CARD VIEW */}
        {!loading && view === "card" && (
          <div className="row g-3">
            {filteredJobs.map(job => (
              <div key={job._id} className="col-12 col-md-6 col-lg-4">
                <motion.div whileHover={{ y: -6 }} className="job-card">

                  <h5 className="fw-bold">{job.jobTitle}</h5>

                  <p className="text-muted mb-1">
                    {job.department} • {job.level}
                  </p>

                  <p className="salary">
                    💰 {job.salaryRange || "Not disclosed"}
                  </p>

                  <span
                    onClick={() => toggleStatus(job)}
                    className={`badge ${job.isActive ? "bg-success" : "bg-secondary"}`}
                  >
                    {job.isActive ? "Active" : "Inactive"}
                  </span>

                  <div className="actions mt-3">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => openEditModal(job)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => setDeleteId(job._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>

                </motion.div>
              </div>
            ))}
          </div>
        )}

        {/* DELETE MODAL */}
        {deleteId && (
  <div className="overlay">
    <div className="confirm-box">

      <div className="confirm-icon">
        <FaTrash />
      </div>

      <h5 className="fw-bold">Delete Job?</h5>
      <p>This action cannot be undone.</p>

      <div className="d-flex justify-content-center gap-2 mt-3">
        <button
          className="btn btn-light"
          onClick={() => setDeleteId(null)}
        >
          Cancel
        </button>

        <button
          className="btn btn-danger"
          onClick={confirmDelete}
        >
          Delete
        </button>
      </div>

    </div>
  </div>
)}

        <JobModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          fetchJobs={fetchJobs}
          editJob={editJob}
        />

      </div>

      {/* STYLES */}


<style>{`
/* ================= TABLE ================= */
.table-box {
  background: white;
  border-radius: 16px;
  padding: 0;
  overflow-x: auto; /* 🔥 responsive */
  box-shadow: 0 10px 30px rgba(0,0,0,0.06);
}

.table {
  min-width: 700px;
  margin-bottom: 0;
}

.table thead {
  position: sticky;
  top: 0;
  background: #fff;
  z-index: 2;
}

.table th {
  font-size: 13px;
  text-transform: uppercase;
  color: #6b7280;
  border-bottom: 1px solid #eee;
}

.table td {
  vertical-align: middle;
  padding: 14px 12px;
}

.table tbody tr {
  transition: all 0.25s ease;
}

.table tbody tr:hover {
  background: #f9fafb;
  transform: scale(1.002);
}

/* Status Badge */
.badge {
  padding: 6px 12px;
  border-radius: 999px;
  font-weight: 500;
  font-size: 12px;
}

/* Action Buttons */
.table .btn {
  border-radius: 50%;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ================= CARD ================= */
.job-card {
  position: relative;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(12px);
  padding: 20px;
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.4);
  box-shadow: 0 10px 30px rgba(0,0,0,0.06);
  transition: all 0.3s ease;
  overflow: hidden;
}

.job-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #6366f1, transparent);
  opacity: 0;
  transition: 0.3s;
}

.job-card:hover::before {
  opacity: 0.08;
}

.job-card:hover {
  transform: translateY(-8px) scale(1.01);
  box-shadow: 0 20px 50px rgba(99,102,241,0.25);
}

/* Card content */
.job-card h5 {
  font-size: 18px;
}

.salary {
  font-size: 14px;
  color: #16a34a;
  font-weight: 500;
}

/* Actions (hidden until hover) */
.job-card .actions {
  opacity: 0;
  transform: translateY(10px);
  transition: 0.3s;
}

.job-card:hover .actions {
  opacity: 1;
  transform: translateY(0);
}

/* ================= DELETE MODAL ================= */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(6px); /* 🔥 premium */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.confirm-box {
  background: white;
  padding: 24px;
  border-radius: 18px;
  width: 340px;
  text-align: center;
  animation: scaleIn 0.25s ease;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.confirm-icon {
  width: 60px;
  height: 60px;
  background: #fee2e2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin: 0 auto 12px;
  font-size: 22px;
}

.confirm-box p {
  font-size: 14px;
  color: #6b7280;
}

.confirm-box .btn {
  border-radius: 999px;
  padding: 6px 18px;
}

/* Animation */
@keyframes scaleIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* ================= RESPONSIVE ================= */
@media (max-width: 768px) {
  .job-card {
    padding: 16px;
  }

  .table {
    font-size: 13px;
  }
}
`}</style>
    </DashboardLayout>
  );
};

export default Jobs;

