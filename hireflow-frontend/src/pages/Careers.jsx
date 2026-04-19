

import { useEffect, useState } from "react";
import { getPublicJobs } from "../services/jobService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaBriefcase,
  FaBuilding,
  FaCalendarAlt,
  FaMoneyBill,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const data = await getPublicJobs();
    setJobs(data);
  };

  const filteredJobs = jobs.filter((job) =>
    job.jobTitle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="hero">
        <div className="container text-center">
          <h2 className="fw-bold">Explore Career Opportunities</h2>
          <p className="sub-text">
            Find your perfect role and grow your career
          </p>

          {/* SEARCH */}
          <div className="search-box">
            <FaSearch />
            <input
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* JOB LIST */}
      <div className="container py-5">
        <div className="row g-4">

          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div key={job._id} className="col-md-4">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="job-card"
                >
                  <h5 className="fw-bold">{job.jobTitle}</h5>

                  <p className="text-muted small mb-2">
                    <FaBuilding /> {job.department} • {job.level}
                  </p>

                  <p className="desc">
                    {job.description?.slice(0, 80) || "No description"}...
                  </p>

                  <div className="job-meta">
                    <span><FaMoneyBill /> {job.salaryRange || "N/A"}</span>
                    <span>
                      <FaCalendarAlt />
                      {job.deadlineDate
                        ? new Date(job.deadlineDate).toLocaleDateString()
                        : "No deadline"}
                    </span>
                  </div>

                  <button
                    className="apply-btn"
                    onClick={() => navigate(`/job/${job._id}`)}
                  >
                    <FaBriefcase /> Apply Now
                  </button>
                </motion.div>
              </div>
            ))
          ) : (
            <p className="text-center text-muted mt-5">
              No jobs found
            </p>
          )}

        </div>
      </div>

      <Footer />

      {/* STYLES */}
      <style>{`

        /* HERO */
        .hero {
          padding: 100px 0 60px;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: white;
        }

        .sub-text {
          opacity: 0.8;
          margin-top: 8px;
        }

        /* SEARCH */
        .search-box {
          margin-top: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.1);
          padding: 12px;
          border-radius: 12px;
          backdrop-filter: blur(10px);
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .search-box input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          color: white;
        }

        /* JOB CARD */
        .job-card {
          background: white;
          padding: 20px;
          border-radius: 16px;
          transition: 0.3s;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .job-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(99,102,241,0.25);
        }

        .desc {
          font-size: 14px;
          color: #555;
          margin-bottom: 10px;
        }

        .job-meta {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: #666;
          margin-bottom: 10px;
        }

        .apply-btn {
          margin-top: auto;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          border: none;
          padding: 8px;
          border-radius: 8px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        /* RESPONSIVE */
        @media(max-width:768px){
          .hero {
            padding: 80px 0 40px;
          }
        }

      `}</style>
    </>
  );
};

export default Careers;
