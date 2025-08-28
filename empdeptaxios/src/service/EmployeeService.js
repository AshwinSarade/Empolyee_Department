// src/service/EmployeeService.js

import axios from 'axios';

const baseURL = 'http://localhost:4000/';

class EmployeeService {
  // Fetch all employees
  getAllEmployees() {
    return axios.get(`${baseURL}employees`);
  }

  // Add a new employee
  addEmployee(emp) {
    return axios.post(`${baseURL}employees`, emp);
  }

  // Delete an employee by empno
  deleteEmployee(empno) {
    return axios.delete(`${baseURL}employees/${empno}`);
  }

  // Fetch a single employee by empno
  getEmployeeById(empno) {
    return axios.get(`${baseURL}employees/${empno}`);
  }

  // Update an existing employee
  updateEmployee(empno, emp) {
    return axios.put(`${baseURL}employees/${empno}`, emp);
  }
}

export default new EmployeeService();
