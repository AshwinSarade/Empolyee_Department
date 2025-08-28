import React, { useState } from "react";
import EmployeeService from "../service/EmployeeService";
import { useNavigate } from "react-router-dom";

export default function EmployeeForm() {
  const [formdetails, setformdetails] = useState({
    EMPNO: "",
    ENAME: "",
    JOB: "",
    MGR: "",
    HIREDATE: "",
    SAL: "",
    COMM: "",
    DEPTNO: "",
  });

  const navigate = useNavigate();

  const handleChange = (event) => {
    let name = event.target.name;
    let value = event.target.value;
    setformdetails({ ...formdetails, [name]: value });
  };

  const addEmployee = () => {
    if (
      formdetails.EMPNO === "" ||
      formdetails.ENAME === "" ||
      formdetails.JOB === "" ||
      formdetails.MGR === "" ||
      formdetails.HIREDATE === "" ||
      formdetails.SAL === "" ||
      formdetails.COMM === "" ||
      formdetails.DEPTNO === ""
    ) {
      alert("Please fill all details");
    } else {
      let emp = {
        EMPNO: parseInt(formdetails.EMPNO),
        ENAME: formdetails.ENAME,
        JOB: formdetails.JOB,
        MGR: parseInt(formdetails.MGR),
        HIREDATE: formdetails.HIREDATE,
        SAL: parseFloat(formdetails.SAL),
        COMM: parseFloat(formdetails.COMM),
        DEPTNO: parseInt(formdetails.DEPTNO),
      };
      EmployeeService.addEmployee(emp)
        .then((result) => {
          console.log(result);
          navigate("/employees");
        })
        .catch((err) => console.error("Error adding employee:", err));
    }
  };

  return (
    <div>
      <form className="p-4 rounded" style={{ backgroundColor: "#000000", color: "#ffffff" }}>
        <div className="container">
          {/* Form Fields */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="EMPNO">EMP No.</label>
              <input
                type="text"
                className="form-control"
                id="EMPNO"
                name="EMPNO"
                onChange={handleChange}
                value={formdetails.EMPNO}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="ENAME">EMP Name :</label>
              <input
                type="text"
                className="form-control"
                id="ENAME"
                name="ENAME"
                onChange={handleChange}
                value={formdetails.ENAME}
              />
            </div>
          </div>

          {/* More Fields */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="JOB">Employee Job</label>
              <input
                type="text"
                className="form-control"
                id="JOB"
                name="JOB"
                onChange={handleChange}
                value={formdetails.JOB}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="SAL">EMP SAL</label>
              <input
                type="text"
                className="form-control"
                id="SAL"
                name="SAL"
                onChange={handleChange}
                value={formdetails.SAL}
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="HIREDATE">EMP Hiredate</label>
              <input
                type="text"
                className="form-control"
                id="HIREDATE"
                name="HIREDATE"
                onChange={handleChange}
                value={formdetails.HIREDATE}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="MGR">EMP Mgr.</label>
              <input
                type="text"
                className="form-control"
                id="MGR"
                name="MGR"
                onChange={handleChange}
                value={formdetails.MGR}
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label htmlFor="COMM">EMP COMM</label>
              <input
                type="text"
                className="form-control"
                id="COMM"
                name="COMM"
                onChange={handleChange}
                value={formdetails.COMM}
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="DEPTNO">EMP DEPT NO</label>
              <input
                type="text"
                className="form-control"
                id="DEPTNO"
                name="DEPTNO"
                onChange={handleChange}
                value={formdetails.DEPTNO}
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-between mt-4">
            <button type="button" className="btn btn-primary" onClick={addEmployee}>
              ADD EMPLOYEE
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/employees")}>
              Back to Employee List
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
