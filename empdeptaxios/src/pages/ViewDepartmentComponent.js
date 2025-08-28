import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DepartmentService from "../service/DepartmentService";

export default function ViewDepartment() {
  const { id } = useParams();
  const [department, setDepartment] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    DepartmentService.getDepartmentById(id)
      .then((res) => {
        setDepartment(res.data.data); // Assuming backend wraps data inside `data`
      })
      .catch((err) => {
        console.error("Error fetching department:", err);
        alert("Error fetching department details.");
        navigate("/departments"); // Fallback navigation
      });
  }, [id]);

  if (!department) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Department Details</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-striped">
            <tbody>
              <tr>
                <th>Department No</th>
                <td>{department.DEPTNO}</td>
              </tr>
              <tr>
                <th>Department Name</th>
                <td>{department.DNAME}</td>
              </tr>
              <tr>
                <th>Location</th>
                <td>{department.LOC}</td>
              </tr>
            </tbody>
          </table>
          <div className="d-flex justify-content-between">
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/edit-department/${id}`)}
            >
              Edit Department
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/departments")}
            >
              Back to List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
