import React from 'react';
import { Link } from 'react-router-dom';

export default function HomeComponent() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Employee & Department Management</h2>

      <div className="row">
        {/* Employee Management */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-light rounded">
            <div className="card-body text-center">
              <h5 className="card-title">Manage Employees</h5>
              <p className="card-text">Efficiently handle employee records and details.</p>
              <Link to="/employees" className="btn btn-outline-primary">
                View Employees
              </Link>
            </div>
          </div>
        </div>

        {/* Department Management */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-light rounded">
            <div className="card-body text-center">
              <h5 className="card-title">Manage Departments</h5>
              <p className="card-text">Organize and oversee department structures.</p>
              <Link to="/departments" className="btn btn-outline-primary">
                View Departments
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Add New Employee */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-light rounded">
            <div className="card-body text-center">
              <h5 className="card-title">Add New Employee</h5>
              <p className="card-text">Introduce new talent to the organization.</p>
              <Link to="/form" className="btn btn-outline-success">
                Add Employee
              </Link>
            </div>
          </div>
        </div>

        {/* Add New Department */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm border-light rounded">
            <div className="card-body text-center">
              <h5 className="card-title">Add New Department</h5>
              <p className="card-text">Establish new departments for growth.</p>
              <Link to="/add-department" className="btn btn-outline-success">
                Add Department
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
