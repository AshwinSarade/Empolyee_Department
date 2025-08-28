// src/pages/DeleteDepartmentComponent.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DepartmentService from "../service/DepartmentService";

export default function DeleteDepartmentComponent() {
  const { deptno } = useParams();
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const deleteDepartment = async () => {
      try {
        const response = await DepartmentService.deleteDepartment(deptno);
        setMessage("Department deleted successfully.");
        setTimeout(() => {
          navigate("/departments");
        }, 2000);
      } catch (error) {
        setMessage("Failed to delete department.");
      }
    };

    if (window.confirm(`Are you sure you want to delete department ${deptno}?`)) {
      deleteDepartment();
    } else {
      setMessage("Deletion cancelled.");
      setTimeout(() => {
        navigate("/departments");
      }, 2000);
    }
  }, [deptno, navigate]);

  return (
    <div className="container mt-4">
      <h2>Delete Department</h2>
      <p>{message}</p>
    </div>
  );
}
