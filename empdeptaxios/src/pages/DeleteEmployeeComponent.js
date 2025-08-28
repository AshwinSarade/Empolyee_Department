import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";

export default function DeleteEmployeeComponent() {
  const { empno } = useParams();           // Get empno from URL
  const navigate = useNavigate();

  useEffect(() => {
    if (empno) {
      EmployeeService.deleteEmployee(empno)
        .then(() => {
          alert(`Employee with ID ${empno} deleted successfully.`);
          navigate("/employees");         // Navigate back to employee list
        })
        .catch((err) => {
          console.error("Error deleting employee:", err);
          alert("Something went wrong while deleting.");
          navigate("/employees");
        });
    }
  }, [empno, navigate]);

  return (
    <div className="container mt-4">
      <h4>Deleting Employee #{empno}...</h4>
      <p>Please wait.</p>
    </div>
  );
}
