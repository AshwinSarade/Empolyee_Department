// src/components/ViewEmployeeComponent.js

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import EmployeeService from '../service/EmployeeService';

export default function ViewEmployeeComponent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((res) => {
        setEmployee(res.data);
      })
      .catch((err) => {
        console.error('Error fetching employee:', err);
      });
  }, [id]);

  if (!employee) {
    return <div className="container mt-4">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h2>Employee Details</h2>
      <table className="table table-bordered">
        <tbody>
          <tr>
            <th>Employee No</th>
            <td>{employee.EMPNO}</td>
          </tr>
          <tr>
            <th>Name</th>
            <td>{employee.ENAME}</td>
          </tr>
          <tr>
            <th>Job</th>
            <td>{employee.JOB}</td>
          </tr>
          <tr>
            <th>Manager ID</th>
            <td>{employee.MGR}</td>
          </tr>
          <tr>
            <th>Hire Date</th>
            <td>{employee.HIREDATE}</td>
          </tr>
          <tr>
            <th>Salary</th>
            <td>{employee.SAL}</td>
          </tr>
          <tr>
            <th>Commission</th>
            <td>{employee.COMM}</td>
          </tr>
          <tr>
            <th>Department No</th>
            <td>{employee.DEPTNO}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3">
        <button className="btn btn-secondary me-2" onClick={() => navigate('/employees')}>
          Back to Employee List
        </button>
        <Link to={`/employees/edit/${employee.EMPNO}`}>
          <button className="btn btn-warning">Edit</button>
        </Link>
      </div>
    </div>
  );
}
