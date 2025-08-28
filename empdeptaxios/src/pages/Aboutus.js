import React from "react";
import { Link } from "react-router-dom";

export default function AboutUs() {
  return (
    <div className="container mt-5" style={{ backgroundColor: "#000", color: "#fff" }}>
      {/* Home Button */}
    

      <div className="card shadow-lg p-4" style={{ backgroundColor: "#333", color: "#fff" }}>
        <h2 className="text-center mb-4 text-primary">About Us</h2>

        <p className="lead text-muted">
          Welcome to the{" "}
          <strong>Employee & Department Management System</strong> – a powerful
          and intuitive platform designed to streamline and simplify workforce
          management.
        </p>

        <hr />

        <h4 className="text-secondary">🚀 Our Mission</h4>
        <p>
          Our mission is to provide businesses with a seamless solution to
          manage employees, departments, and organizational data efficiently. We
          aim to reduce manual effort, increase accuracy, and empower
          decision-making with real-time access to structured information.
        </p>

        <h4 className="text-secondary">🔧 Key Features</h4>
        <ul>
          <li>Manage Employee Records with ease</li>
          <li>Track Department-wise distribution</li>
          <li>CRUD operations for employees and departments</li>
          <li>Responsive UI with role-based access (Admin/User)</li>
          <li>Seamless integration with backend services</li>
        </ul>

        <h4 className="text-secondary">💡 Tech Stack</h4>
        <ul>
          <li>Frontend: ReactJS + Bootstrap</li>
          <li>Backend: Node JS</li>
          <li>Database: MySQL</li>
        </ul>

        <h4 className="text-secondary">👨‍💻 Developed By</h4>
        <p>
          This project was developed by{" "}
          <strong>Ashwin Sarade</strong>, a passionate software developer focused
          on building user-friendly, scalable, and impactful applications.
        </p>

        <p className="text-center mt-4">
          <em>
            “Efficiency is doing better what is already being done.” – Peter
            Drucker
          </em>
        </p>

        <Link to="/home">
        <button className="btn btn-primary mb-3">Home</button>
      </Link>
      </div>
    </div>
  );
}
