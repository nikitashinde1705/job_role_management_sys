import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getPublicJobs } from "../services/jobService";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaBuilding,
  FaMoneyBill,
  FaCalendarAlt,
  FaCheckCircle,
  FaArrowLeft,
} from "react-icons/fa";
import ApplyModal from "../components/ApplyModal";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    const data = await getPublicJobs();
    const selected = data.find((j) => j._id === id);
    setJob(selected);
  };

  if (!job) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Navbar />

      {/* HERO HEADER */}
      <div className="hero">
        <div className="container">

          {/* BACK BUTTON */}
          <button
            className="back-btn"
            onClick={() => navigate("/careers")}
          >
            <FaArrowLeft /> Back to Jobs
          </button>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="fw-bold">{job.jobTitle}</h2>
            <p className="sub-text">
              {job.department} • {job.level}
            </p>
          </motion.div>

        </div>
      </div>

      {/* CONTENT */}
      <div className="container py-5">
        <div className="row g-4">

          {/* LEFT */}
          <div className="col-md-8">
            <div className="card-pro">

              <h5 className="fw-bold mb-3">Job Description</h5>
              <p className="text-muted">{job.description}</p>

              <h5 className="fw-bold mt-4">What You'll Gain</h5>
              <ul className="text-muted">
                <li>Real-world project experience</li>
                <li>Mentorship from senior developers</li>
                <li>Flexible work hours</li>
                <li>Certificate upon completion</li>
                <li>Opportunity for full-time conversion</li>
              </ul>

              <h5 className="fw-bold mt-4">Why Join Us?</h5>
              <ul className="text-muted">
                <li>Work with modern tech stack</li>
                <li>Collaborative team environment</li>
                <li>Growth-focused culture</li>
              </ul>

            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-4">
            <div className="card-pro sticky-card">

              <h5 className="fw-bold mb-3">Job Details</h5>

              <div className="job-info">
                <p><FaBriefcase /> {job.level}</p>
                <p><FaBuilding /> {job.department}</p>
                <p><FaMoneyBill /> {job.salaryRange || "Not disclosed"}</p>
                <p>
                  <FaCalendarAlt />
                  {job.deadlineDate
                    ? new Date(job.deadlineDate).toDateString()
                    : "No deadline"}
                </p>
                <p className="text-success">
                  <FaCheckCircle /> Active
                </p>
              </div>

              <button
                className="apply-btn"
                onClick={() => setShowModal(true)}
              >
                Apply Now
              </button>

            </div>
          </div>

        </div>
      </div>

      <Footer />

      {/* MODAL */}
      {showModal && (
        <ApplyModal
          jobId={job._id}
          onClose={() => setShowModal(false)}
        />
      )}

      {/* STYLES */}
      <style>{`

        /* HERO */
        .hero {
          padding: 100px 0 40px;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: white;
        }

        .sub-text {
          opacity: 0.8;
        }

        /* BACK BUTTON */
        .back-btn {
          margin-bottom: 20px;
          background: rgba(255,255,255,0.1);
          border: none;
          padding: 6px 12px;
          border-radius: 8px;
          color: white;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        /* CARD */
        .card-pro {
          background: white;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          transition: 0.3s;
        }

        .card-pro:hover {
          box-shadow: 0 20px 40px rgba(99,102,241,0.2);
        }

        /* RIGHT CARD */
        .sticky-card {
          position: sticky;
          top: 100px;
        }

        .job-info p {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 8px;
          color: #555;
        }

        /* APPLY BUTTON */
        .apply-btn {
          width: 100%;
          margin-top: 15px;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          border: none;
          padding: 10px;
          border-radius: 10px;
          color: white;
          font-weight: 500;
        }

        /* RESPONSIVE */
        @media(max-width:768px){
          .sticky-card {
            position: static;
          }

          .hero {
            padding: 80px 0 30px;
          }
        }

      `}</style>
    </>
  );
};

export default JobDetails;