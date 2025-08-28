import axios from "axios";

const BASE_URL = "http://localhost:4000"; // your backend URL

const loginAdmin = (admin) => {
  return axios.post(`${BASE_URL}/admin/login`, admin);
};

const AdminService = {
  loginAdmin,
};

export default AdminService;
