const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const studentRoutes = require("./routes/student");
const departmentRoutes = require("./routes/department");
const feesRoutes = require("./routes/fees");
const marksRoutes = require("./routes/marks");

app.use("/student", studentRoutes);
app.use("/department", departmentRoutes);
app.use("/fees", feesRoutes);
app.use("/marks", marksRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

const departmentRoutes = require("./routes/department");
app.use("/department", departmentRoutes);

// ==================== DEPARTMENT FETCH API ====================

// ✅ Add Department
async function addDepartment() {
  let deptId = document.getElementById("deptId").value;
  let deptName = document.getElementById("deptName").value;

  let department = { deptId, deptName };

  await fetch("http://localhost:5000/department/add", {
    method: "POST",                               // send data
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(department)
  });

  loadDepartments(); // refresh table
  document.getElementById("deptForm").reset();
}

// ✅ Load Departments
async function loadDepartments() {
  let response = await fetch("http://localhost:5000/department/list"); // get data
  let departments = await response.json();

  let table = document.getElementById("deptTable");
  table.innerHTML = "";
  departments.forEach(d => {
    table.innerHTML += `<tr><td>${d.deptId}</td><td>${d.deptName}</td></tr>`;
  });
}
const studentRoutes = require("./routes/student");
app.use("/student", studentRoutes);

const feesRoutes = require("./routes/fees");
app.use("/fees", feesRoutes);

const marksRoutes = require("./routes/marks");
app.use("/marks", marksRoutes);
