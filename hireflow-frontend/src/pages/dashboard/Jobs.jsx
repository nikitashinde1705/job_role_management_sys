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
              <h5 className="fw-bold">Delete Job?</h5>
              <p>This action cannot be undone.</p>

              <div className="d-flex justify-content-end gap-2">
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
        .table-box {
          background: white;
          border-radius: 16px;
          padding: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .table tr:hover {
          background: #f8fafc;
        }

        .job-card {
          background: white;
          padding: 18px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: 0.3s;
        }

        .job-card:hover {
          box-shadow: 0 20px 40px rgba(99,102,241,0.2);
        }

        .salary {
          font-size: 14px;
          margin-bottom: 8px;
        }

        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .confirm-box {
          background: white;
          padding: 20px;
          border-radius: 14px;
          width: 320px;
        }
      `}</style>
    </DashboardLayout>
  );
};

export default Jobs;