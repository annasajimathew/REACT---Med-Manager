import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaEdit,  FaSearch } from "react-icons/fa";
import { getAllMedicines, deleteMedicine } from "../services/allAPI";

function Medicines() {
  const [medicines, setMedicines] = useState([]); //stores the list of all medicines fetched from the server.
  const [search, setSearch] = useState(""); //stores the text typed in the search box.

  

  // Function to fetch all medicines and update state
  const fetchMedicines = async () => {
    const res = await getAllMedicines(); // getAllMedicines : API function that fetches data from JSON-server:
    setMedicines(res.data); //res.data = the actual medicines array
  };
//ensures it only runs once.
  useEffect(() => {
    fetchMedicines();
  }, []);

  // Delete medicine and refresh
  const removeMedicine = async (id) => {
    if (window.confirm("Delete this medicine?")) {
      await deleteMedicine(id);
      fetchMedicines(); // refresh list automatically
    }
  };

//Active, Expiring Soon, or Expired.
  const getStatus = (expiryDate) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diff = Math.ceil((expiry - today) / (1000 * 3600 * 24));

  if (diff < 0) return { text: "Expired", color: "#e84944ff" }; // red
  if (diff <= 30) return { text: "Expiring Soon", color: "#f1a234ff" }; // orange/yellow
  return { text: "Active", color: "#48d248ff" }; // green
};


  // Filter medicines by search (name or purpose)
  const filteredMeds = medicines.filter((med) =>
      med.name.toLowerCase().includes(search.toLowerCase()) ||
      med.purpose.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-center " style={{ color: "#543915" }}>Medicines</h2>

      <div className="mb-3 d-flex align-items-center gap-2">
        <FaSearch style={{ color: "#543915", fontSize: "3rem" }} />
  <label style={{ fontWeight: "bold", color: "cornsilk", marginBottom: '20px', fontSize:'30px', WebkitTextStroke: "1px black" }}>SEARCH  </label>
        <input type="text" className="form-control mb-3"placeholder="Search medicine by name or purpose..." 
        value={search} onChange={(e)=>setSearch(e.target.value)} style={{ borderColor: "#8C5E3C ", backgroundColor: 'cornsilk' }}/>
      </div>
      {/* value={search} → binds the input box to the search state.
          onChange → updates search whenever user types. */}

      {
      filteredMeds.length == 0 ? 
        <p>No medicines found. <Link to="/add">Add one</Link></p>
       : 
        <div className="table-responsive" >
          <table className="table table-bordered" style={{border:'solid 3px #543915', }} >
            <thead>
              <tr>
                <th>Name</th>
                <th>Purpose</th>
                <th>Expiry</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
  {filteredMeds.map((med) => {
    const status = getStatus(med.expiry);
    return (
      <tr key={med.id}>
        <td>{med.name}</td>
        <td>{med.purpose}</td>
        <td>{med.expiry}</td>
        <td>{med.stock}</td>
        <td style={{ color: status.color, fontWeight: "bold" }}>{status.text}</td>
        <td>
          <Link to={`/edit/${med.id}`} className="btn btn-warning btn-sm me-2"><FaEdit /></Link>
          <button onClick={() => removeMedicine(med.id)} className="btn btn-danger btn-sm"><FaTrash /></button>
        </td>
      </tr>
    );
  })}
</tbody>

          </table>
        </div>
      
      }
    </div>
  );
}

export default Medicines;
