import React, { useState } from "react";
import DepartmentService from "../service/DepartmentService";
import { useNavigate } from "react-router-dom";

export default function DepartmentForm() {
  const [dept, setDept] = useState({
    DEPTNO: "",
    DNAME: "",
    LOC: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setDept({
      ...dept,
      [e.target.name]: e.target.value,
    });
  };

  const saveDepartment = (e) => {
    e.preventDefault();
    DepartmentService.addDepartment(dept)
      .then((res) => {
        alert("Department added successfully!");
        navigate("/departments");
      })
      .catch((err) => {
        alert("Failed to add department");
      });
  };

  return (
    <div className="container mt-4 p-4 rounded" style={{ backgroundColor: "#000", color: "#fff" }}>
      <h2>Add New Department</h2>
      <form onSubmit={saveDepartment}>
        <div className="form-group mb-3">
          <label>Department Number</label>
          <input
            type="number"
            className="form-control"
            name="DEPTNO"
            value={dept.DEPTNO}
            onChange={handleChange}
            required
            style={{ backgroundColor: "#333", color: "#fff", border: "1px solid #555" }}
          />
        </div>
        <div className="form-group mb-3">
          <label>Department Name</label>
          <input
            type="text"
            className="form-control"
            name="DNAME"
            value={dept.DNAME}
            onChange={handleChange}
            required
            style={{ backgroundColor: "#333", color: "#fff", border: "1px solid #555" }}
          />
        </div>
        <div className="form-group mb-3">
          <label>Location</label>
          <input
            type="text"
            className="form-control"
            name="LOC"
            value={dept.LOC}
            onChange={handleChange}
            required
            style={{ backgroundColor: "#333", color: "#fff", border: "1px solid #555" }}
          />
        </div>
        <div className="d-flex justify-content-between">
          <button className="btn btn-light" type="submit">
            Add Department
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate("/departments")}
          >
            Back to Department List
          </button>
        </div>
      </form>
    </div>
  );
}
