import React from "react"; 
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPills } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

function Footer() {
  const location = useLocation();

  const linkStyle = (path) => ({
    color: location.pathname === path ? "#EFBA75" : "white",
  });

  return (
    <footer className="text-white mt-5 p-4" style={{background: "linear-gradient(135deg, #543915, #efba75ff)"}}>
      <div className="container">
        <div className="row text-center text-md-start">

          {/* Logo & Description */}
          <div className="col-12 col-md-4 mb-4">
            <h4 className="fw-bold d-flex align-items-center justify-content-center justify-content-md-start flex-wrap">
              <FaPills className="me-2" /> MedManager
            </h4>
            <p style={{ lineHeight: "1.7" }}>Your personal assistant to track medicine expiry, stock levels, and stay safe.</p>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="p-0" style={{ listStyle: "none", lineHeight: "2" }}>
              <li><Link className="fql text-decoration-none" to="/" style={linkStyle("/")}>🏠 Home</Link></li>
              <li><Link className="fql text-decoration-none" to="/medicines" style={linkStyle("/medicines")}>💊 Medicines</Link></li>
              <li><Link className="fql text-decoration-none" to="/add" style={linkStyle("/add")}>➕ Add Medicine</Link></li>
              <li><Link className="fql text-decoration-none" to="/history" style={linkStyle("/history")}>🗑️ Trash</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="d-flex align-items-center justify-content-center justify-content-md-start"><FaEnvelope className="me-2 text-warning" /> support@medmanager.com</p>
            <p className="d-flex align-items-center justify-content-center justify-content-md-start"><FaPhone className="me-2 text-success" /> +91 9995932255</p>
            <p className="d-flex align-items-center justify-content-center justify-content-md-start"><FaMapMarkerAlt className="me-2 text-danger" /> Kochi, Kerala</p>

            <div className="mt-3 d-flex justify-content-center justify-content-md-start flex-wrap gap-3">
              <a href="#" style={{ color: "white", fontSize: "1.5rem" }}><FaFacebook /></a>
              <a href="#" style={{ color: "white", fontSize: "1.5rem" }}><FaInstagram /></a>
              <a href="#" style={{ color: "white", fontSize: "1.5rem" }}><FaTwitter /></a>
            </div>
          </div>

        </div>

        {/* Bottom Text */}
        <div className="text-center mt-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.3)" }}>
          <p className="mb-0">
            © 2025 <strong>MedManager</strong>. All Rights Reserved. <br />
            Made with ❤️ By Anna.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
