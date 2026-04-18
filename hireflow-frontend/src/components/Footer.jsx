const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h5>HireFlow</h5>
            <p>Modern job portal to manage hiring efficiently.</p>
          </div>

          <div className="col-md-4">
            <h6>Links</h6>
            <p>Home</p>
            <p>Careers</p>
          </div>

          <div className="col-md-4">
            <h6>Contact</h6>
            <p>support@hireflow.com</p>
          </div>

        </div>

        <hr />
        <p className="text-center">© 2026 HireFlow</p>
      </div>

      <style>{`
        .footer {
          background: #0f172a;
          color: white;
          padding: 40px 0;
        }

        .footer h5 {
          color: #6366f1;
        }

        .footer p {
          font-size: 14px;
          opacity: 0.8;
        }
      `}</style>
    </footer>
  );
};

export default Footer;