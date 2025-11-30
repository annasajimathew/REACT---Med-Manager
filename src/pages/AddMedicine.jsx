import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addMedicine } from "../services/allAPI";

function AddMedicine() {
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [expiry, setExpiry] = useState("");
  const [stock, setStock] = useState("");

  const navigate = useNavigate(); //useNavigate → React Router hook to redirect user after form submission.

  const submit = async (e) => {
    e.preventDefault(); //prevents the page from reloading when the form is submitted.

    // Validation: all fields must be filled
    if (!name || !purpose || !expiry || !stock) {
      alert("Please fill all fields!");
      return;
    }

    // Add medicine via API
    await addMedicine({ name, purpose, expiry, stock });

    // Redirect to Medicines page
    navigate("/medicines");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px",backgroundColor:'#f8e9d5ff',border:'solid #543915',borderRadius: '5px',padding:'10px' }}>
      <h2 className="mb-4" style={{ color: "#543915" }}>Add Medicine</h2>
      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Medicine Name</label>
          <input className="form-control" required value={name} onChange={(e) => setName(e.target.value)}/>
          {/* required ensures the input cannot be empty before submission. */}
        </div>
        <div className="mb-3">
          <label className="form-label">Purpose</label>
          <input className="form-control" required value={purpose} onChange={(e) => setPurpose(e.target.value)}/>
        </div>
        <div className="mb-3">
          <label className="form-label">Expiry Date</label>
          <input type="date" className="form-control" required value={expiry} onChange={(e) => setExpiry(e.target.value)}/>
        </div>
        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input type="number" className="form-control" required value={stock} onChange={(e) => setStock(e.target.value)}/>
        </div>

        <button className="btn" style={{ backgroundColor: "#EFBA75", color: "#543915", fontWeight: "600" }} type="submit">
          Add Medicine
        </button>
      </form>
    </div>
  );
}

export default AddMedicine;
