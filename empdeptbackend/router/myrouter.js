//import all libraries

const express = require("express");
const myroute = express.Router();
const connection = require("../db/dbconnection");
// const { route } = require("../app");

//set all url handlers
myroute.get("/employees", (req, resp) => {
  connection.query("select * from emp", function (err, data, fields) {
    if (!err) {
      resp.status(200).send(data);
    } else {
      resp.status(500).send("No data found");
    }
  });
});

myroute.get("/employees/:id", (req, resp) => {
  connection.query(
    "select * from emp where empno=?",
    [req.params.id],
    function (err, data, fields) {
      if (!err && data.length > 0) {
        resp.status(200).send(data[0]);
      } else {
        resp.status(500).send("No data found ");
      }
    }
  );
});

// add new employee
myroute.post("/employees", (req, resp) => {
  console.log(req.body);
  connection.query(
    "insert into emp values(?,?,?,?,?,?,?,?)",
    [
      req.body.EMPNO,
      req.body.ENAME,
      req.body.JOB,
      req.body.MGR,
      req.body.HIREDATE,
      req.body.SAL,
      req.body.COMM,
      req.body.DEPTNO,
    ],
    function (err, data, fields) {
      if (!err) {
        resp.status(201).send("employee added successfully...");
      } else {
        console.log(err);
        resp.status(500).send("Employee not added ... ");
      }
    }
  );
});

// update new employee
myroute.put("/employees/:id", (req, resp) => {
  console.log(req.body);
  connection.query(
    "update emp set ENAME=?,JOB=?,MGR=?,HIREDATE=?,SAL=?,COMM=?,DEPTNO=? where EMPNO=?",
    [
      req.body.ENAME,
      req.body.JOB,
      req.body.MGR,
      req.body.HIREDATE,
      req.body.SAL,
      req.body.COMM,
      req.body.DEPTNO,
      req.params.id,
    ],
    function (err, data, fields) {
      if (!err) {
        resp.status(200).send("employee updated successfully...");
      } else {
        console.log(err);
        resp.status(500).send("Employee not updated ... ");
      }
    }
  );
});

// delete employee
myroute.delete("/employees/:id", (req, resp) => {
  console.log(req.body);
  connection.query(
    "delete from emp where empno=?",
    [req.params.id],
    function (err, data, fields) {
      if (!err) {
        resp.status(200).send("employee deleted successfully...");
      } else {
        console.log(err);
        resp.status(500).send("Employee not deleted ... ");
      }
    }
  );
});

//////////////////////////////////////////////////////////////////
//  for departments
myroute.get("/departments", (req, resp) => {
  connection.query("select * from dept", function (err, data, fields) {
    if (!err && data.length > 0) {
      resp.status(200).send(data);
    } else {
      resp.status(500).send("no data found");
    }
  });
});

// fetch data by id
myroute.get("/departments/:id", (req, resp) => {
  const departmentId = req.params.id;

  if (!isFinite(departmentId)) {
    return resp.status(400).json({
      status: "error",
      message: "Invalid Id , Id must be numeric..",
    });
  }

  connection.query("SELECT * FROM dept WHERE deptno = ?", [departmentId], (err, data) => {
    if (err) {
      console.error("Database Error:", err.message); // Log the error for debugging
      return resp.status(500).json({
        status: "error",
        message: "Failed to retrieve department data",
        error: "DB_ERR", // Include the detailed error message (optional)
      });
    }

    // Check if no data was found
    if (data.length === 0) {
      return resp.status(404).json({
        status: "error",
        message: `No department found with ID: ${departmentId}`,
      });
    }

    // Send the successful response
    resp.status(200).json({
      status: "success",
      message: "Department data retrieved successfully",
      data: data[0], // Return the first record
    });
  });
});

//inserting department
myroute.post("/departments", (req, resp) => {
  const deptNo = parseInt(req.body.DEPTNO, 10); // Parse DEPTNO to an integer
  const deptName = req.body.DNAME;
  const deptLoc = req.body.LOC;

  // Validate if deptNo is a valid integer
  if (isNaN(deptNo)) {
    return resp.status(400).json({
      status: "error",
      message: "insertion of data failed",
      error:
        "Bad Request - deptno should be numeric, name should be a string, and location should be a string.",
    });
  }

  connection.query(
    "insert into dept values (?,?,?)",
    [deptNo, deptName, deptLoc],
    function (err, data, fields) {
      if (err) {
        return resp.status(500).json({
          status: "error",
          message: "Failed to insert data",
          error: "DB_ERR",
        });
      }

      resp.status(201).json({
        status: "success",
        message: "Data inserted successfully with id : " + deptNo,
      });
    }
  );
});


//delete departments
myroute.delete("/departments/:id", (req, resp) => {
  const deptNo = req.params.id;

  if (isNaN(deptNo)) {
    return resp.status(400).json({
      status: "error",
      message: "deletion failed",
      error: "Bad Request - deptno should be numeric",
    });
  }

  connection.query("delete from dept where deptno=?", [deptNo], function (err, data, fields) {
    if (err) {
      return resp.status(500).json({
        status: "error",
        message: "Failed to delete data",
        error: "DB_ERR",
      });
    }

    if (data.affectedRows == 0) {
      return resp.status(404).json({
        status: "error",
        message: `No department found for this id: ${deptNo}`,
      });
    } else {
      resp.status(200).json({
        status: "success",
        message: "Data deleted successfully with id: " + deptNo,
      });
    }
  });
});


//for updating department
myroute.put("/departments/:id", (req, resp) => {
  
  const departmentId = req.params.id;
  //   const { dname, loc } = req.body;

  // // Validate input
  // if (!departmentId) {
  //   return resp.status(400).json({
  //     status: "error",
  //     message: "Department ID is required",
  //   });
  // }

  if (isNaN(departmentId)) {
    return resp.status(400).json({
      status: "error",
      message: "Invalid Department ID. It must be a numeric value.",
    });
  }

  //   if (!dname || !loc) {
  //     return resp.status(400).json({
  //       status: "error",
  //       message: "Both 'dname' and 'loc' fields are required",
  //     });
  //   }

  // Execute the update query
  connection.query("UPDATE dept SET dname = ?, loc = ? WHERE deptno = ?",
    [req.body.DNAME, req.body.LOC, departmentId],
    (err, result) => {
      if (err) {
        // Database error handling
        console.error("Database Error:", err.message);
        return resp.status(500).json({
          status: "error",
          message: "An error occurred while updating the department",
          error: err.message, // Debugging purposes
        });
      }

      // Check if the department exists
      if (result.affectedRows === 0) {
        return resp.status(404).json({
          status: "error",
          message: `No department found with ID: ${departmentId}`,
        });
      }

      // Successfully updated
      resp.status(200).json({
        status: "success",
        message: `Department with ID: ${departmentId} updated successfully`,
      });
    }
  );
});

myroute.get('/api/counts', async (req, res) => {
  try {
    const employeeCount = await query('SELECT COUNT(*) AS count FROM employees');
    const departmentCount = await query('SELECT COUNT(*) AS count FROM departments');
    res.json({
      employees: employeeCount[0].count,
      departments: departmentCount[0].count,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch counts' });
  }
});



////////////////////////////////////////////////////////////////////
// Admin login API (POST)
myroute.post("/admin/login", (req, res) => {
  const { username, password } = req.body;
  connection.query("SELECT * FROM admin WHERE username = ? AND password = ?", [username, password], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error" });

    if (results.length > 0) {
      res.status(200).json({ message: "Login successful" });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });
});

module.exports = myroute;
