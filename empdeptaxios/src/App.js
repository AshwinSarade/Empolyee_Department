import logo from "./logo.svg";
import "./App.css";
import "bootstrap/dist/css/bootstrap.css";
import MyHeader from "./components/MyHeader";
import MyFooter from "./components/MyFooter";
import MainNavBar from "./components/MainNavBar";
import { Navigate, Route, Routes } from "react-router-dom";
import HomeComponent from "./pages/HomeComponent";
import EmployeeTabComponent from "./pages/EmployeeTabComponent";
import DepartmentTabComponent from "./pages/DepartmentTabComponent";
import Aboutus from "./pages/Aboutus";
import EmployeeForm from "./pages/EmployeeForm";
import DeleteEmployeeComponent from "./pages/DeleteEmployeeComponent";
import EditEmployee from "./pages/EditEmpComponent";
import ViewEmployeeComponent from "./pages/ViewEmployeeComponent";
import AdminLogin from "./pages/AdminLogin";
import DepartmentForm from "./pages/DepartmentForm";
import DeleteDepartmentComponent from "./pages/DeleteDepartmentComponent";
import EditDepartmentComponent from "./pages/EditDepartmentComponent";
import ViewDepartmentComponent from "./pages/ViewDepartmentComponent";
import React, { useState } from "react";

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  return (
    <div>
      <MyHeader />

      {/*  Show navbar only when admin is logged in */}
      {isAdminLoggedIn && <MainNavBar />}

      <Routes>
        {/* Always show login first */}
        <Route path="/" element={<Navigate replace to="/admin" />} />

        {/* Admin Login Route */}
        <Route
          path="/admin"
          element={<AdminLogin setIsAdminLoggedIn={setIsAdminLoggedIn} />}
        />

        {/* Protected Routes - Only accessible when the admin is logged in */}
        {isAdminLoggedIn && (
          <>
            <Route path="/home" element={<HomeComponent />} />
            <Route path="/employees" element={<EmployeeTabComponent />} />
            <Route path="/aboutus" element={<Aboutus />} />
            <Route path="/form" element={<EmployeeForm />} />
            <Route path="/employees/edit/:id" element={<EditEmployee />} />
            <Route path="/delete/:empno" element={<DeleteEmployeeComponent />} />
            <Route path="/employees/view/:id" element={<ViewEmployeeComponent />} />
            
            {/* Department Routes */}
            <Route path="/departments" element={<DepartmentTabComponent />} />
            <Route path="/deptform" element={<DepartmentForm />} />
            <Route path="/add-department" element={<DepartmentForm />} />
            <Route path="/delete-department/:deptno" element={<DeleteDepartmentComponent />} />
            <Route path="/edit-department/:id" element={<EditDepartmentComponent />} />
            <Route path="/view-department/:id" element={<ViewDepartmentComponent />} />


    


          </>
        )}

        {/* Redirect unknown paths */}
        <Route path="*" element={<Navigate to="/admin" />} />
      </Routes>

      <MyFooter />
    </div>
  );
}

export default App;
