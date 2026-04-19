
import { useState, useEffect } from "react";
import { FaEye, FaTrash } from "react-icons/fa";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getApplications,
  updateApplicationStatus,
  deleteApplication,
} from "../../services/applicationService";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";


import {
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaUserCheck,
  FaBriefcase,
} from "react-icons/fa";

import { motion } from "framer-motion";
import { toast } from "react-toastify";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState(null);
const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    shortlisted: 0,
    selected: 0,
    hired: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const calculateStats = (apps) => {
    const todayDate = new Date().toDateString();

    let total = apps.length;
    let today = 0;
    let shortlisted = 0;
    let selected = 0;
    let hired = 0;

    apps.forEach((app) => {
      if (new Date(app.createdAt).toDateString() === todayDate) today++;
      if (app.status === "shortlisted") shortlisted++;
      if (app.status === "selected") selected++;
      if (app.status === "hired") hired++;
    });

    setStats({ total, today, shortlisted, selected, hired });
  };

  const fetchData = async () => {
    const apps = await getApplications();
    setApplications(apps);
    calculateStats(apps);
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateApplicationStatus(id, status);

      const updated = applications.map((app) =>
        app._id === id ? { ...app, status } : app
      );

      setApplications(updated);
      calculateStats(updated);

      toast.success("Status updated");
    } catch {
      toast.error("Update failed");
    }
  };

  const filteredApps = applications
    .filter((app) =>
      app.fullName?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((app) => (filter === "all" ? true : app.status === filter));

  const statusOptions = [
    { label: "Shortlisted", value: "shortlisted" },
    { label: "Selected", value: "selected" },
    { label: "Hired", value: "hired" },
    { label: "Rejected", value: "rejected" },
  ];

  // ✅ PREMIUM STATUS
  const statusTemplate = (row) => {
  const colors = {
    shortlisted: "#6366f1",
    selected: "#0ea5e9",
    hired: "#22c55e",
    rejected: "#ef4444",
  };

  return (
    <Dropdown
      value={row.status}
      options={statusOptions}
      onChange={(e) => handleStatusChange(row._id, e.value)}
      className="status-dropdown"
      panelClassName="status-panel"
    />
  );
};

  // ✅ NAME
  const nameTemplate = (row) => (
    <div className="d-flex align-items-center gap-2">
      <div
        className="d-flex align-items-center justify-content-center text-white"
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
        }}
      >
        {row.fullName?.charAt(0).toUpperCase()}
      </div>
      <div>
        <div className="fw-semibold">{row.fullName}</div>
        <small className="text-muted">{row.email}</small>
      </div>
    </div>
  );

 const handleDelete = async () => {
  await deleteApplication(deleteId);
  fetchData();
  setShowDeleteModal(false);
  setDeleteId(null);
  toast.success("Deleted");
};

  // ✅ ACTIONS
  const actionTemplate = (row) => (
  <div className="d-flex gap-2">
    <button
      className="action-btn view"
      onClick={() =>
        window.open(`http://localhost:5000/${row.resume}`, "_blank")
      }
    >
      <FaEye />
    </button>

    <button
      className="action-btn delete"
      onClick={() => {
  setDeleteId(row._id);
  setShowDeleteModal(true);
}}
    >
      <FaTrash />
    </button>
  </div>
);

  return (
    <DashboardLayout>
      <div className="content">

        {/* HEADER */}
        <h5 className="fw-bold mb-0">Applications</h5>
        <small className="text-muted">
          Track and manage candidate applications
        </small>

        {/* STATS */}
        <div className="row g-2 my-3">
          {[
            { label: "Total", value: stats.total, icon: <FaUsers />, color: "#6366f1" },
            { label: "Today", value: stats.today, icon: <FaClock />, color: "#f59e0b" },
            { label: "Shortlisted", value: stats.shortlisted, icon: <FaCheckCircle />, color: "#22c55e" },
            { label: "Selected", value: stats.selected, icon: <FaUserCheck />, color: "#0ea5e9" },
            { label: "Hired", value: stats.hired, icon: <FaBriefcase />, color: "#10b981" },
          ].map((item, i) => (
            <div key={i} className="col-6 col-md-2">
              <motion.div
                whileHover={{ y: -4 }}
                className="p-2 text-white rounded shadow-sm d-flex justify-content-between align-items-center"
                style={{
                  background: `linear-gradient(135deg, ${item.color}, #00000020)`
                }}
              >
                <div>
                  <small>{item.label}</small>
                  <div className="fw-bold">{item.value}</div>
                </div>
                <div>{item.icon}</div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* FILTER */}
        <div className="d-flex gap-2 mb-3 flex-wrap">
          {["all", "shortlisted", "selected", "hired"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>

        {/* SEARCH */}
        <InputText
          placeholder="Search candidate..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-3"
          style={{
            borderRadius: "20px",
            padding: "8px 14px",
          }}
        />

        {/* TABLE */}
        <div
          style={{
            background: "linear-gradient(135deg,#eef2ff,#f8fafc)",
            padding: "16px",
            borderRadius: "16px",
          }}
        >
          <div
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "10px",
            }}
          >
            <DataTable
              value={filteredApps}
              paginator
              rows={5}
              scrollable
              scrollHeight="400px"
              className="premium-table"
              rowClassName={() => "premium-row"}
            >
              <Column header="Candidate" body={nameTemplate} />
              <Column field="job.jobTitle" header="Job Role" />
              <Column
                header="Date"
                body={(row) =>
                  new Date(row.createdAt).toLocaleDateString()
                }
              />
              <Column header="Status" body={statusTemplate} />
              <Column header="Actions" body={actionTemplate} />
            </DataTable>
          </div>
        </div>

        {/* STYLES */}
        <style>{`

/* ===== TABLE ===== */
.premium-table .p-datatable-thead > tr > th {
  font-size: 13px;
  padding: 10px;
  color: #64748b;
  font-weight: 600;
}

.premium-table .p-datatable-tbody > tr > td {
  padding: 10px 12px;
}

/* ROW HOVER */
.premium-row {
  transition: all 0.25s ease;
}
.premium-row:hover {
  background: #eef2ff !important;
  transform: scale(1.01);
  box-shadow: 0 8px 20px rgba(99,102,241,0.08);
}

/* ===== FILTER BUTTON ===== */
.filter-btn {
  padding: 6px 16px;
  border-radius: 20px;
  border: 1px solid #6366f1;
  background: transparent;
  color: #6366f1;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.25s ease;
}

.filter-btn:hover {
  background: #eef2ff;
}

.filter-btn.active {
  background: linear-gradient(135deg,#6366f1,#8b5cf6);
  color: white;
  border: none;
  box-shadow: 0 6px 18px rgba(99,102,241,0.3);
}

/* ===== STATUS DROPDOWN (FIXED PREMIUM) ===== */
.status-dropdown .p-dropdown {
  border-radius: 20px !important;
  padding: 3px 10px !important;
  border: 1px solid #6366f1 !important;
  background: #f8fafc !important;
  min-width: 130px;
  transition: 0.2s;
}

.status-dropdown .p-dropdown:hover {
  border-color: #8b5cf6 !important;
}

.status-dropdown .p-dropdown-label {
  font-size: 13px;
  font-weight: 500;
  color: #6366f1 !important;
}

.status-dropdown .p-dropdown-trigger {
  color: #6366f1 !important;
}

/* DROPDOWN PANEL */
.status-panel {
  border-radius: 12px !important;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.status-panel .p-dropdown-item {
  padding: 10px 12px;
  font-size: 13px;
  transition: 0.2s;
}

.status-panel .p-dropdown-item:hover {
  background: #eef2ff !important;
}

/* ===== ACTION BUTTON (ICON BASED) ===== */
.action-btn {
  border: none;
  border-radius: 10px;
  padding: 7px;
  background: #f1f5f9;
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ICON SIZE */
.action-btn svg {
  font-size: 14px;
}

/* HOVER EFFECT */
.action-btn.view:hover {
  background: #6366f1;
  color: white;
  box-shadow: 0 10px 20px rgba(99,102,241,0.3);
}

.action-btn.delete:hover {
  background: #ef4444;
  color: white;
  box-shadow: 0 10px 20px rgba(239,68,68,0.3);
}

/* ===== REMOVE SCROLLBAR LOOK ===== */
.p-datatable-wrapper {
  scrollbar-width: none;
}
.p-datatable-wrapper::-webkit-scrollbar {
  display: none;
}

/* ===== DELETE MODAL ===== */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-box {
  background: white;
  padding: 20px;
  border-radius: 14px;
  width: 300px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  animation: scaleIn 0.2s ease;
}

@keyframes scaleIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

`}</style>

      </div>
      {showDeleteModal && (
  <div className="modal-overlay">
    <div className="modal-box">
      <h6 className="fw-bold mb-2">Delete Application?</h6>
      <p className="text-muted mb-3">
        Are you sure you want to delete this application?
      </p>

      <div className="d-flex justify-content-end gap-2">
        <button
          className="btn btn-light"
          onClick={() => setShowDeleteModal(false)}
        >
          Cancel
        </button>

        <button
          className="btn btn-danger"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  </div>
)}
    </DashboardLayout>
  );
};

export default Applications;