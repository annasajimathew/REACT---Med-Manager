import React from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaList, FaPills, FaClock, FaHeart, FaBell, FaCalendarCheck } from "react-icons/fa";

function Home() {
  return (
    <div>
      
      <div className="container text-center py-5 d-flex flex-column align-items-center justify-content-start" style={{minHeight:"100vh", backgroundColor: "#efe1d1ff", borderRadius: "20px", marginTop: "30px", padding: "50px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)", minHeight: "100vh"}}>
        <h1 className="fw-bold" style={{ color: "#2f180ac7" }}>Welcome to MedManager</h1>
        <p className="mt-3" style={{ maxWidth: "600px", lineHeight: "1.6" }}>
          Track medicines, manage expiry dates, and never miss a dose again.
          MedManager helps you organize your medicines, set reminders, and view
          upcoming expiries at a glance. Stay healthy and never worry about
          missing your medications!</p>

        <div className="mt-4 d-flex justify-content-center gap-4">
          <Link to="/add" className="btn home-link fw-bold" style={{backgroundColor: "#6b0d1c9f", color: "cornsilk", padding: "12px 25px", boxShadow: "0 3px 10px rgba(0,0,0,0.2)", transition: "transform 0.2s, box-shadow 0.2s",}}><FaPlus className="me-2" /> Add Medicine</Link>
          <Link to="/medicines" className="btn home-link fw-bold" style={{backgroundColor: "#6b0d1c9f", color: "cornsilk", padding: "12px 25px", boxShadow: "0 3px 10px rgba(0,0,0,0.2)", transition: "transform 0.2s, box-shadow 0.2s",}}><FaList className="me-2" /> View Medicine</Link>
        </div>

        {/* Features Section */}
        <div className="mt-5 d-flex flex-wrap justify-content-center gap-5" style={{ maxWidth: "900px" }}>
          <div className="d-flex flex-column align-items-center" style={{backgroundColor: "#fff", padding: "20px",borderRadius: "15px",
            boxShadow: "0 3px 15px rgba(0,0,0,0.1)",width: "250px",}}>          
            <FaPills size={50} style={{ color: "#87490fde" }} />
            <h5 className="mt-3 fw-bold">Medicine Tracking</h5>
            <p>Keep track of all your medicines and stock at home.</p>
          </div>

          <div className="d-flex flex-column align-items-center" style={{backgroundColor: "#fff", padding: "20px", borderRadius: "15px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)",  width: "250px"}}>
            <FaClock size={50} style={{ color: "#87490fde" }} />
            <h5 className="mt-3 fw-bold">Expiry Reminders</h5>
            <p>Never miss an expiry date with automated alerts.</p>
          </div>
        </div>
      </div>

      
     {/* section-2 */}
<div 
  className="container d-flex flex-column align-items-center justify-content-between"
  style={{minHeight: "100vh", backgroundColor: "#6b0d1c9f", borderRadius: "20px", marginTop: "30px",padding: "40px 50px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)", color: "cornsilk", textAlign: "center"}}>

  <div>
    <h2 className="fw-bold mb-3">Why Choose MedManager?</h2>
    <p style={{ maxWidth: "700px", lineHeight: "1.6", marginBottom: "20px" }}>
      MedManager makes healthcare easier. Track medicines, receive timely reminders, 
      and manage your health efficiently all in one place.
    </p>
    <p style={{ maxWidth: "700px", lineHeight: "1.6" }}>
      Stay organized, never miss a dose, and enjoy peace of mind knowing your medicine routine is on track.
    </p>
  </div>

  {/* sec-2 Cards */}
  <div className="d-flex flex-wrap justify-content-center gap-4 mt-4" style={{ maxWidth: "900px" }}>
    <div className="d-flex flex-column align-items-center" style={{flex: "1 1 250px", minHeight: "250px", backgroundColor: "#efe1d1ff", color: "#6b0d1c", padding: "20px", borderRadius: "15px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)"}}>
      <FaHeart size={50} style={{ color: "#87490fde" }} />
      <h5 className="mt-3 fw-bold">Personal Health</h5>
      <p>Track your medicines and improve your health efficiently.</p>
    </div>

    <div className="d-flex flex-column align-items-center" style={{flex: "1 1 250px", minHeight: "250px", backgroundColor: "#efe1d1ff", color: "#6b0d1c", padding: "20px", borderRadius: "15px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)"}}>
      <FaBell size={50} style={{ color: "#87490fde" }} />
      <h5 className="mt-3 fw-bold">Timely Reminders</h5>
      <p>Never miss a dose or an expiry date with smart alerts.</p>
    </div>

    <div className="d-flex flex-column align-items-center" style={{flex: "1 1 250px", minHeight: "250px", backgroundColor: "#efe1d1ff", color: "#6b0d1c", padding: "20px", borderRadius: "15px", boxShadow: "0 3px 15px rgba(0,0,0,0.1)"}}>
      <FaCalendarCheck size={50} style={{ color: "#87490fde" }} />
      <h5 className="mt-3 fw-bold">Schedule Management</h5>
      <p>Plan your doses and manage your medicine schedule easily.</p>
    </div> 
  </div>
</div>

    </div>
  );
}

export default Home;
