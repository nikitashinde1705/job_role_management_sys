import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaBriefcase,
  FaUsers,
  FaRocket,
  FaCalendarAlt,
  FaMoneyBill,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { getPublicJobs } from "../services/jobService";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  const [stats, setStats] = useState({
    jobs: 0,
    users: 0,
    companies: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
    startCounting();
  }, []);

  const fetchJobs = async () => {
    const data = await getPublicJobs();
    setJobs(data);
  };

  // 🔥 SMOOTH COUNTER (0 → value)
  const startCounting = () => {
    const targets = {
      jobs: 234,
      users: 1280,
      companies: 78,
    };

    let start = 0;

    const interval = setInterval(() => {
      start += 8;

      setStats({
        jobs: Math.min(start, targets.jobs),
        users: Math.min(start * 5, targets.users),
        companies: Math.min(Math.floor(start / 2), targets.companies),
      });

      if (start >= 240) clearInterval(interval);
    }, 20);
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="hero">
        <div className="container text-center">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            Discover Your Next Career Move
          </motion.h1>

          <p className="sub-text">
            AI-powered hiring platform for modern professionals
          </p>

          <div className="search-box">
            <FaSearch />
            <input
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button onClick={() => navigate("/careers")}>
              Search
            </button>
          </div>
        </div>
      </div>

      {/* 🔥 STATS */}
      <div className="container stats-section">
        <div className="row g-4 text-center">

          <div className="col-md-4">
            <div className="stat-card">
              <h2>{stats.jobs}+</h2>
              <p>Active Jobs</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card">
              <h2>{stats.users}+</h2>
              <p>Applicants</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card">
              <h2>{stats.companies}+</h2>
              <p>Companies</p>
            </div>
          </div>

        </div>
      </div>

      {/* FEATURES */}
      <div className="container py-5">
        <div className="row g-4">
          {[ 
            { icon: <FaBriefcase />, title: "Smart Matching" },
            { icon: <FaUsers />, title: "Verified Employers" },
            { icon: <FaRocket />, title: "Fast Hiring" }
          ].map((item, i) => (
            <div className="col-md-4" key={i}>
              <motion.div whileHover={{ y: -10 }} className="feature-card">
                <div className="icon">{item.icon}</div>
                <h5>{item.title}</h5>
                <p>We connect the right talent instantly.</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* JOBS */}
      <div className="container pb-5">
        <h3 className="text-center fw-bold mb-4">Trending Jobs</h3>

        <div className="row g-4">
          {jobs.slice(0, 6).map((job) => (
            <div key={job._id} className="col-md-4">
              <motion.div whileHover={{ scale: 1.05 }} className="job-card">

                <h5>{job.jobTitle}</h5>
                <p className="text-muted small">
                  {job.department} • {job.level}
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

                <button onClick={() => navigate(`/job/${job._id}`)}>
                  Apply Now
                </button>

              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 CTA SECTION */}
      <div className="cta">
        <div className="container text-center">
          <h3>Ready to Start Your Career?</h3>
          <p>Join thousands of professionals using HireFlow</p>
          <button onClick={() => navigate("/careers")}>
            Explore Jobs
          </button>
        </div>
      </div>

      <Footer />

      {/* STYLES */}
      <style>{`

        .hero {
          padding: 120px 0 60px;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: white;
        }

        .sub-text {
          opacity: 0.8;
        }

        .search-box {
          margin-top: 20px;
          display: flex;
          gap: 10px;
          background: rgba(255,255,255,0.1);
          padding: 12px;
          border-radius: 12px;
        }

        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          color: white;
        }

        .search-box button {
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          border: none;
          padding: 8px 14px;
          border-radius: 8px;
          color: white;
        }

        /* 🔥 STATS */
        .stats-section {
          margin-top: -40px;
        }

        .stat-card {
          background: white;
          padding: 25px;
          border-radius: 18px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.08);
          transition: 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-6px);
        }

        /* FEATURES */
        .feature-card {
          background: white;
          padding: 25px;
          border-radius: 16px;
          text-align: center;
        }

        /* JOB */
        .job-card {
          background: white;
          padding: 20px;
          border-radius: 16px;
          transition: 0.3s;
          display: flex;
          flex-direction: column;
        }

        .job-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(99,102,241,0.25);
        }

        .job-meta {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin: 10px 0;
        }

        .job-card button {
          margin-top: auto;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          border: none;
          padding: 8px;
          border-radius: 8px;
          color: white;
        }

        /* CTA */
        .cta {
          padding: 60px 0;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: white;
        }

        .cta button {
          margin-top: 15px;
          padding: 10px 20px;
          border: none;
          border-radius: 10px;
          background: white;
          color: #6366f1;
        }

        @media(max-width:768px){
          .search-box {
            flex-direction: column;
          }
        }

      `}</style>
    </>
  );
};

export default Home;