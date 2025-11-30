import React, { useEffect, useState } from "react";
import { getHistory, deleteHistory } from "../services/allAPI";

function History() {
  const [deletedMeds, setDeletedMeds] = useState([]); //State to store deleted medicines

  const fetchHistory = async () => {
    const res = await getHistory(); //gets history from backend
    setDeletedMeds(res.data); //res.data contains all deleted medicines.
  };

  useEffect(() => {
    fetchHistory(); //called to load deleted medicines immediately.
  }, []);

  const handleDeleteHistory = async () => {
    if (window.confirm("Are you sure you want to delete all history?")) {
      await deleteHistory(); //If user clicks “OK”, deleteHistory() sends a DELETE request to backend.
      fetchHistory(); // refresh list -history
    }
  };
  
  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-center" style={{ color: "#543915" }}>Deleted Medicines History</h1>
        {
        deletedMeds.length > 0 && 
          <button onClick={handleDeleteHistory} className="btn btn-danger" style={{ height: "40px" }}>
            Delete History
          </button>
        }
      </div>

      {deletedMeds.length == 0 ? 
        <p className="text-center text-muted">No deleted medicines yet.</p>
       : 
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead style={{ backgroundColor: "#543915", color: "white" }}>
              <tr>
                <th>Name</th>
                <th>Stock</th>
                <th>Expiry Date</th>
                <th>Deleted At</th>
              </tr>
            </thead>
            <tbody>
              {
              deletedMeds.map((med) => (
                <tr key={med.id}>
                  <td>{med.name}</td>
                  <td>{med.stock}</td>
                  <td>{med.expiry}</td>
                  <td>{new Date(med.deletedAt).toLocaleString()}</td>
                </tr>
              ))
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  );
}

export default History;
