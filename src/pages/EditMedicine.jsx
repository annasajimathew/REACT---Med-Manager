import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { serverURL } from "../services/ServerURL";
import { updateMedicine } from "../services/allAPI";


function EditMedicine() {
  const { id } = useParams(); // extracts id from URL
  const navigate = useNavigate(); //redirect to /medicines after update.

  const [medicine, setMedicine] = useState({
    name: "",
    purpose: "",
    expiry: "",
    stock: ""
  });

  // Fetch single medicine by ID
  useEffect(() => {
    const fetchMedicine = async () => {
      try {
        const res = await axios.get(`${serverURL}/medicines/${id}`);
        setMedicine(res.data); // pre-fill form with fetched data
      } catch (err) {
        alert("Medicine not found!");
      }
    };
    fetchMedicine();
  }, [id]);

  //to edit 
  const handleChange = (e) => {
    setMedicine({ ...medicine, [e.target.name]: e.target.value }); //e.target.name is the name attribute of the input (e.g. "name", "purpose", "expiry", "stock").
  }; //[e.target.name]: e.target.value updates only the changed field.

  const submit = async (e) => {
    e.preventDefault();

    // Validate fields
    if (!medicine.name || !medicine.purpose || !medicine.expiry || !medicine.stock) {
      alert("Please fill all fields!");
      return;
    }

    await updateMedicine(id, medicine); // update via API
    navigate("/medicines");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px",backgroundColor:'#f8e9d5ff',border:'solid #543915',borderRadius: '5px',padding:'10px' }}>
      <h2 className="mb-4" style={{ color: "#543915" }}>Edit Medicine</h2>
      <form onSubmit={submit}> {/* when submitted, calls the submit function */}
        <div className="mb-3">
          <label className="form-label">Medicine Name</label>
          <input className="form-control" name="name" value={medicine.name} onChange={handleChange}/>
        </div>
        <div className="mb-3">
          <label className="form-label">Purpose</label>
          <input className="form-control" name="purpose" value={medicine.purpose} onChange={handleChange}/>
        </div>
        <div className="mb-3">
          <label className="form-label">Expiry Date</label>
          <input type="date" className="form-control" name="expiry" value={medicine.expiry} onChange={handleChange}/>
        </div>
        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input type="number" className="form-control" name="stock" value={medicine.stock} onChange={handleChange}/>
        </div>

        <button  className="btn" style={{ backgroundColor: "#EFBA75", color: "#543915", fontWeight: "600" }} type="submit">
          Update Medicine
        </button>
      </form>
    </div>
  );
}

export default EditMedicine;
