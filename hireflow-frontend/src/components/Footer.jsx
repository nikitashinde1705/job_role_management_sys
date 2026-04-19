
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      {/* TOP BORDER GLOW */}
      <div className="footer-glow"></div>

      <div className="container">
        <div className="row g-4">

          {/* BRAND */}
          <div className="col-md-4">
            <h4 className="brand">HireFlow</h4>
            <p>
              Modern job portal to simplify hiring and connect talent
              with the right opportunities.
            </p>

            {/* SOCIAL */}
            <div className="socials">
              <FaGithub />
              <FaLinkedin />
              <FaTwitter />
            </div>
          </div>

          {/* LINKS */}
          <div className="col-md-2">
            <h6>Product</h6>
            <p>Find Jobs</p>
            <p>Post Jobs</p>
            <p>Dashboard</p>
          </div>

          <div className="col-md-2">
            <h6>Company</h6>
            <p>About</p>
            <p>Careers</p>
            <p>Contact</p>
          </div>

          <div className="col-md-2">
            <h6>Resources</h6>
            <p>Help Center</p>
            <p>Privacy Policy</p>
            <p>Terms</p>
          </div>

          {/* CONTACT */}
          <div className="col-md-2">
            <h6>Contact</h6>
            <p>support@hireflow.com</p>
            <p>Pune, India</p>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>© 2026 HireFlow. All rights reserved.</p>
          <p className="made-by">Made with ❤️ by Nikita</p>
        </div>
      </div>

      <style>{`

        .footer {
          background: #0f172a;
          color: white;
          padding: 60px 0 20px;
          position: relative;
        }

        /* 🔥 GLOW LINE */
        .footer-glow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg,#6366f1,#8b5cf6);
          box-shadow: 0 0 20px #6366f1;
        }

        .brand {
          font-weight: 700;
          font-size: 22px;
          color: #8b5cf6;
        }

        .footer p {
          font-size: 14px;
          opacity: 0.75;
          margin: 6px 0;
          cursor: pointer;
        }

        .footer p:hover {
          opacity: 1;
          color: #8b5cf6;
        }

        .footer h6 {
          margin-bottom: 10px;
          font-weight: 600;
        }

        /* 🔥 SOCIAL ICONS */
        .socials {
          display: flex;
          gap: 12px;
          margin-top: 15px;
        }

        .socials svg {
          font-size: 18px;
          cursor: pointer;
          transition: 0.3s;
        }

        .socials svg:hover {
          color: #8b5cf6;
          transform: translateY(-2px);
        }

        /* 🔥 BOTTOM */
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          margin-top: 30px;
          padding-top: 15px;
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
        }

        .made-by {
          color: #8b5cf6;
          font-weight: 500;
        }

        @media(max-width:768px){
          .footer-bottom {
            flex-direction: column;
            text-align: center;
            gap: 8px;
          }
        }

      `}</style>
    </footer>
  );
};

export default Footer;

