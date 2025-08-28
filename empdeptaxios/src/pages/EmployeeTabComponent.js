import React, { useEffect, useState } from "react";
import EmployeeService from "../service/EmployeeService";
import { Link, useNavigate } from "react-router-dom";

export default function EmployeeTabComponent() {
  const [emparr, setemparr] = useState([]);
  const [searcharr, setsearcharr] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchdata();
  }, []);

  useEffect(() => {
    setsearcharr([...emparr]);
  }, [emparr]);

  const fetchdata = () => {
    EmployeeService.getAllEmployees()
      .then((response) => {
        setemparr([...response.data]);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div>
      {/* Home Button */}
    

      {/* Add New Employee Button */}
      <Link to="/form">
        <button className="btn btn-info mb-3 ms-2">Add New Employee</button>
      </Link>

      {/* Employee Table */}
      <table className="table table-striped mt-3">
        <thead>
          <tr>
            <th>Emp No</th>
            <th>Name</th>
            <th>Job</th>
            <th>Manager ID</th>
            <th>Hiredate</th>
            <th>Salary</th>
            <th>Commission</th>
            <th>Department No</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {searcharr.map((emp) => (
            <tr key={emp.EMPNO}>
              <td>{emp.EMPNO}</td>
              <td>{emp.ENAME}</td>
              <td>{emp.JOB}</td>
              <td>{emp.MGR}</td>
              <td>{emp.HIREDATE}</td>
              <td>{emp.SAL}</td>
              <td>{emp.COMM}</td>
              <td>{emp.DEPTNO}</td>
              <td>
                <Link to={`/employees/edit/${emp.EMPNO}`}>
                  <button className="btn btn-warning">Edit</button>
                </Link>
                &nbsp;
                <Link to={`/delete/${emp.EMPNO}`}>
                  <button className="btn btn-danger">Delete</button>
                </Link>
                &nbsp;
                <button
                  className="btn btn-success"
                  onClick={() => navigate(`/employees/view/${emp.EMPNO}`)}
                >
                  View
                </button>


              </td>
            </tr>
          ))}

<Link to="/home">
        <button className="btn btn-primary mb-3">Home</button>
      </Link>
        </tbody>
      </table>
    </div>
  );
}
