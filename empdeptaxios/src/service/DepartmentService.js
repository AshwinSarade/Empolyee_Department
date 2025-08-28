// src/service/DepartmentService.js

import axios from "axios";

const BASE_URL = "http://localhost:4000/departments";

// Fetch all departments
const getAllDepartments = () => axios.get(BASE_URL);

// Fetch a single department by ID
// const getDepartmentById = (id) => axios.get(`${BASE_URL}/${id}`);

// Add a new department
const addDepartment = (dept) => axios.post(BASE_URL, dept);

// Update an existing department by ID
// const updateDepartment = (id, departmentData) => axios.put(`${BASE_URL}/${id}`, departmentData);

// Delete a department by ID
const deleteDepartment = (id) => axios.delete(`${BASE_URL}/${id}`);


const getDepartmentById = (id) => axios.get(`${BASE_URL}/${id}`);

const updateDepartment = (id, data) => axios.put(`${BASE_URL}/${id}`, data);

const DepartmentService = {
  getAllDepartments,
  getDepartmentById,
  addDepartment,
  updateDepartment,
  deleteDepartment,
};

export default DepartmentService;
