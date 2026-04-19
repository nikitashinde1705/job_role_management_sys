import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
  FaSearch,
  FaCalendarAlt,
  FaMoneyBill,
  FaFire,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import { getPublicJobs } from "../services/jobService";
import { useNavigate } from "react-router-dom";

const suggestions = ["React Developer", "Backend Engineer", "UI/UX Designer"];

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [showSuggest, setShowSuggest] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const data = await getPublicJobs();
    setJobs(data);
  };

  return (
    <>
      <Navbar />

      {/* 🔥 HERO */}
      <div className="hero">

        {/* GLOW ELEMENTS */}
        <div className="glow glow1"></div>
        <div className="glow glow2"></div>

        <div className="container hero-grid">

          {/* LEFT */}
          <div className="hero-left">
            <h1>
              Discover Your <span>Next Opportunity</span>
            </h1>

            <p>
              Smart hiring platform connecting talent with top companies.
            </p>

            {/* 🔥 SEARCH */}
            <div
              className="search-box"
              onFocus={() => setShowSuggest(true)}
              onBlur={() => setTimeout(() => setShowSuggest(false), 200)}
            >
              <FaSearch />
              <input
                placeholder="Search jobs, skills..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button onClick={() => navigate("/careers")}>
                Search
              </button>

              {/* 🔥 SUGGESTIONS */}
              {showSuggest && (
                <div className="suggestions">
                  {suggestions.map((item, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setSearch(item);
                        navigate("/careers");
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-right">
            <motion.div whileHover={{ y: -10 }} className="glass-card">
              <FaFire /> Trending Jobs
              <p>High demand roles updated daily</p>
            </motion.div>

            <motion.div whileHover={{ y: -10 }} className="glass-card second">
              <FaFire /> Fast Hiring
              <p>Apply and get response quickly</p>
            </motion.div>
          </div>

        </div>
      </div>

      {/* 🔥 JOBS */}
      <div className="container jobs-section">
        <h3 className="text-center fw-bold mb-4">Trending Jobs</h3>

        <div className="row g-4">
          {jobs.slice(0, 6).map((job) => (
            <div key={job._id} className="col-md-4">
              <motion.div whileHover={{ y: -8 }} className="job-card">

                <div className="job-header">
                  <div className="avatar">
                    {job.jobTitle.charAt(0)}
                  </div>

                  <div>
                    <h6>{job.jobTitle}</h6>
                    <p>{job.department}</p>
                  </div>
                </div>

                <div className="tags">
                  <span>{job.level}</span>
                  <span>Full-time</span>
                </div>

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

      <Footer />

      {/* 🎨 STYLES */}
      <style>{`

        .hero {
          padding: 120px 0;
          background: linear-gradient(270deg, #0f172a, #1e293b, #0f172a);
          background-size: 400% 400%;
          animation: gradientMove 12s ease infinite;
          color: white;
          position: relative;
          overflow: hidden;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* GLOW */
        .glow {
          position: absolute;
          width: 300px;
          height: 300px;
          background: #6366f1;
          filter: blur(120px);
          opacity: 0.2;
        }

        .glow1 { top: -50px; left: -50px; }
        .glow2 { bottom: -50px; right: -50px; }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .hero h1 {
          font-size: 48px;
          font-weight: 800;
        }

        .hero span {
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          -webkit-background-clip: text;
          color: transparent;
        }

        /* SEARCH */
        .search-box {
          margin-top: 25px;
          display: flex;
          gap: 10px;
          background: rgba(255,255,255,0.08);
          padding: 14px;
          border-radius: 50px;
          position: relative;
        }

        .suggestions {
          position: absolute;
          top: 60px;
          width: 100%;
          background: #1e293b;
          border-radius: 10px;
          padding: 10px;
        }

        .suggestions div {
          padding: 8px;
          cursor: pointer;
        }

        .suggestions div:hover {
          background: rgba(255,255,255,0.1);
        }

        /* GLASS CARD */
        .glass-card {
          background: rgba(255,255,255,0.08);
          padding: 20px;
          border-radius: 16px;
          margin-bottom: 20px;
          backdrop-filter: blur(10px);
        }

        .second {
          margin-left: 60px;
        }

        /* JOB CARD */
        .job-card {
          background: white;
          padding: 20px;
          border-radius: 16px;
        }

        .job-header {
          display: flex;
          gap: 10px;
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #6366f1;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tags span {
          background: #eef2ff;
          padding: 4px 8px;
          margin-right: 5px;
          border-radius: 6px;
        }

        .job-meta {
          display: flex;
          justify-content: space-between;
          margin: 10px 0;
        }

        .job-card button {
          width: 100%;
          padding: 10px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: white;
        }

        @media(max-width:768px){
          .hero-grid {
            grid-template-columns: 1fr;
          }
        }

      `}</style>
    </>
  );
};

export default Home;
