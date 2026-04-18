import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const data = await loginUser(form);
      localStorage.setItem("token", data.token);
      toast.success("Login successful");
      navigate("/admin/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">

      {/* LEFT PANEL */}
      <div className="left-panel">
        <div className="grid-overlay"></div>
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>

        <div className="left-content">
          <h1>HireFlow 🚀</h1>
          <p>
            Manage jobs, track applications, and streamline your hiring process
            with a powerful dashboard.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">

        {/* BACK BUTTON */}
        <div className="back-home" onClick={() => navigate("/")}>
          ← Back to Home
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="login-card"
        >

          {/* 🔥 HEADER */}
          <div className="login-header">
            <h2>Welcome Back </h2>
            <p>Login to your account to continue</p>
          </div>

          <form onSubmit={handleLogin}>

            {/* EMAIL */}
            <div className="form-group">
              <label>Email Address</label>
              <div className="input-box">
                <FaEnvelope />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label>Password</label>
              <div className="input-box">
                <FaLock />
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <span onClick={() => setShowPass(!showPass)}>
                  {showPass ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="extra">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <span className="forgot">Forgot?</span>
            </div>

            {/* BUTTON */}
            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

        </motion.div>
      </div>

      {/* STYLES */}
      <style>{`

        .login-wrapper {
          display: flex;
          height: 100vh;
        }

        /* LEFT */
        .left-panel {
          flex: 1;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          position: relative;
        }

        .left-content {
          max-width: 400px;
          text-align: center;
        }

        /* RIGHT */
        .right-panel {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8fafc;
          position: relative;
        }

        /* BACK */
        .back-home {
          position: absolute;
          top: 20px;
          left: 20px;
          cursor: pointer;
          font-size: 14px;
        }

        /* CARD */
        .login-card {
          width: 380px;
          padding: 32px;
          border-radius: 18px;
          background: white;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
        }

        .login-header {
          margin-bottom: 25px;
        }

        .login-header h2 {
          font-weight: 700;
        }

        .login-header p {
          color: #64748b;
          font-size: 14px;
        }

        /* FORM */
        .form-group {
          margin-bottom: 18px;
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

        .input-box span {
          cursor: pointer;
        }

        .extra {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin-bottom: 20px;
        }

        button {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg,#6366f1,#8b5cf6);
          color: white;
        }

        @media(max-width:768px){
          .left-panel {
            display: none;
          }
        }

      `}</style>
    </div>
  );
};

export default Login;