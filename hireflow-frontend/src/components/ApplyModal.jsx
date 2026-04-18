import { useState } from "react";
import { applyJob } from "../services/applicationService";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGlobe,
  FaFileUpload,
} from "react-icons/fa";

const ApplyModal = ({ jobId, onClose }) => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedin: "",
    portfolio: "",
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async () => {
    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    try {
      await applyJob(jobId, data);
      toast.success("Application submitted 🚀");
      onClose();
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="overlay">

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        className="modal-card"
      >

        {/* HEADER */}
        <div className="modal-header">
          <h4>Apply for this Job</h4>
          <span onClick={onClose}>✕</span>
        </div>

        {/* FORM */}
        <div className="form">

          {/* FULL NAME */}
          <div className="form-group">
            <label>Full Name *</label>
            <div className="input-box">
              <FaUser />
              <input
                name="fullName"
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="form-group">
            <label>Email *</label>
            <div className="input-box">
              <FaEnvelope />
              <input
                name="email"
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>
          </div>

          {/* PHONE */}
          <div className="form-group">
            <label>Phone *</label>
            <div className="input-box">
              <FaPhone />
              <input
                name="phone"
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          {/* LINKEDIN */}
          <div className="form-group">
            <label>LinkedIn</label>
            <div className="input-box">
              <FaLinkedin />
              <input
                name="linkedin"
                onChange={handleChange}
                placeholder="Profile link"
              />
            </div>
          </div>

          {/* PORTFOLIO */}
          <div className="form-group">
            <label>Portfolio</label>
            <div className="input-box">
              <FaGlobe />
              <input
                name="portfolio"
                onChange={handleChange}
                placeholder="Portfolio URL"
              />
            </div>
          </div>

          {/* FILE */}
          <div className="form-group">
            <label>Resume *</label>
            <div className="file-box">
              <FaFileUpload />
              <input type="file" name="resume" onChange={handleChange} />
            </div>
          </div>

        </div>

        {/* ACTIONS */}
        <div className="actions">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>

          <button className="btn-submit" onClick={handleSubmit}>
            Submit Application
          </button>
        </div>

      </motion.div>

      {/* STYLES */}
      <style>{`

        /* OVERLAY */
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        /* MODAL */
        .modal-card {
          width: 480px;
          max-height: 90vh;
          overflow-y: auto;
          background: white;
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 25px 60px rgba(0,0,0,0.2);
        }

        /* HEADER */
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .modal-header span {
          cursor: pointer;
          font-size: 18px;
        }

        /* FORM */
        .form-group {
          margin-bottom: 15px;
        }

        .form-group label {
          font-size: 13px;
          margin-bottom: 5px;
          display: block;
        }

        .input-box {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #e2e8f0;
          padding: 10px;
          border-radius: 10px;
        }

        .input-box input {
          border: none;
          outline: none;
          width: 100%;
        }

        /* FILE */
        .file-box {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px dashed #cbd5f5;
          padding: 10px;
          border-radius: 10px;
        }

        /* BUTTONS */
        .actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 15px;
        }

        .btn-cancel {
          background: #f1f5f9;
          border: none;
          padding: 8px 14px;
          border-radius: 8px;
        }

        .btn-submit {
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          border: none;
          padding: 8px 14px;
          border-radius: 8px;
          color: white;
        }

        /* MOBILE */
        @media(max-width:768px){
          .modal-card {
            width: 90%;
          }
        }

      `}</style>
    </div>
  );
};

export default ApplyModal;