// src/pages/DepartmentTabComponent.jsx
import React, { useEffect, useState } from "react";
import DepartmentService from "../service/DepartmentService";
import { Link } from "react-router-dom";

export default function DepartmentTabComponent() {
  const [deptArr, setDeptArr] = useState([]);
  const [searchArr, setSearchArr] = useState([]);

  useEffect(() => {
    fetchDepartments();
  }, []);

  useEffect(() => {
    setSearchArr([...deptArr]);
  }, [deptArr]);

  const fetchDepartments = () => {
    DepartmentService.getAllDepartments()
      .then((response) => {
        setDeptArr(response.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="container mt-4">
      <Link to="/add-department">
        <button type="button" className="btn btn-info mb-3">
          Add new Department
        </button>
      </Link>

    

      <table className="table table-striped mt-2">
        <thead>
          <tr>
            <th>Dept No</th>
            <th>Department Name</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {searchArr.map((dept) => (
            <tr key={dept.DEPTNO}>
              <td>{dept.DEPTNO}</td>
              <td>{dept.DNAME}</td>
              <td>{dept.LOC}</td>
              <td>
              <Link to={`/edit-department/${dept.DEPTNO}`}>
                   <button type="button" className="btn btn-primary">
                    Edit
                  </button>
            </Link>
                &nbsp;
                <Link to={`/delete-department/${dept.DEPTNO}`}>
                  <button type="button" className="btn btn-danger">
                    Delete
                  </button>
                </Link>
                &nbsp;
                <Link to={`/view-department/${dept.DEPTNO}`}>
                  <button type="button" className="btn btn-success">
                      View
                  </button>
               </Link>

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
