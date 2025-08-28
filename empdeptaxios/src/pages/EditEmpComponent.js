// src/components/EditEmployeeComponent.js

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../service/EmployeeService';

export default function EditEmployeeComponent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    EMPNO: '',
    ENAME: '',
    JOB: '',
    MGR: '',
    HIREDATE: '',
    SAL: '',
    COMM: '',
    DEPTNO: '',
  });

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((res) => {
        const emp = res.data;
        emp.HIREDATE = new Date(emp.HIREDATE).toISOString().split('T')[0]; // yyyy-mm-dd
        setEmployee(emp);
      })
      .catch((err) => console.error('Error fetching employee:', err));
  }, [id]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    EmployeeService.updateEmployee(id, employee)
      .then(() => {
        alert('Employee updated successfully');
        navigate('/employees');
      })
      .catch((err) => console.error('Error updating employee:', err));
  };

  return (
    <div className="container mt-4 p-4" style={{ backgroundColor: '#000', color: '#fff', borderRadius: '10px' }}>
      <h2 className="mb-4">Edit Employee</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-3">
          <label>Name</label>
          <input type="text" className="form-control" name="ENAME" value={employee.ENAME} onChange={handleChange} required />
        </div>

        <div className="form-group mb-3">
          <label>Job</label>
          <input type="text" className="form-control" name="JOB" value={employee.JOB} onChange={handleChange} required />
        </div>

        <div className="form-group mb-3">
          <label>Manager ID</label>
          <input type="number" className="form-control" name="MGR" value={employee.MGR} onChange={handleChange} />
        </div>

        <div className="form-group mb-3">
          <label>Hire Date</label>
          <input type="date" className="form-control" name="HIREDATE" value={employee.HIREDATE} onChange={handleChange} required />
        </div>

        <div className="form-group mb-3">
          <label>Salary</label>
          <input type="number" className="form-control" name="SAL" value={employee.SAL} onChange={handleChange} required />
        </div>

        <div className="form-group mb-3">
          <label>Commission</label>
          <input type="number" className="form-control" name="COMM" value={employee.COMM} onChange={handleChange} />
        </div>

        <div className="form-group mb-3">
          <label>Department No</label>
          <input type="number" className="form-control" name="DEPTNO" value={employee.DEPTNO} onChange={handleChange} required />
        </div>

        <div className="d-flex justify-content-between mt-4">
          <button type="submit" className="btn btn-primary">Update Employee</button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/employees')}>Back to Employee List</button>
        </div>
      </form>
    </div>
  );
}
