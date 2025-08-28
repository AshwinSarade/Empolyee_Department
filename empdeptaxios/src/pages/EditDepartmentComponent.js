import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DepartmentService from "../service/DepartmentService";

export default function EditDepartmentComponent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState({
    DNAME: "",
    LOC: "",
  });

  useEffect(() => {
    DepartmentService.getDepartmentById(id)
      .then((res) => {
        setDepartment({
          DNAME: res.data.DNAME,
          LOC: res.data.LOC,
        });
      })
      .catch((err) => {
        console.error("Failed to fetch department", err);
      });
  }, [id]);

  const handleChange = (e) => {
    setDepartment({
      ...department,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    DepartmentService.updateDepartment(id, department)
      .then((res) => {
        alert("Department updated successfully!");
        navigate("/departments"); // redirect to department list page
      })
      .catch((err) => {
        console.error("Update failed", err);
        alert("Failed to update department.");
      });
  };

  return (
    <div className="container mt-5">
      <h3>Edit Department</h3>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Department Name</label>
          <input
            type="text"
            className="form-control"
            name="DNAME"
            value={department.DNAME}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Location</label>
          <input
            type="text"
            className="form-control"
            name="LOC"
            value={department.LOC}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">
          Update
        </button>
        &nbsp;
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/departments")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}
