function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Login");
  }
}

let studentList = [];

function addStudent() {
  let rollNo = document.getElementById("rollNo").value;
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let mobileNo = document.getElementById("mobileNo").value;

  let student = { rollNo, name, email, mobileNo };
  studentList.push(student);

  displayStudents();
  document.getElementById("studentForm").reset();
}

function displayStudents() {
  let table = document.getElementById("studentTable");
  table.innerHTML = "";
  studentList.forEach(stu => {
    table.innerHTML += `
      <tr>
        <td>${stu.rollNo}</td>
        <td>${stu.name}</td>
        <td>${stu.email}</td>
        <td>${stu.mobileNo}</td>
      </tr>
    `;
  });
}

function logout() {
  window.location.href = "index.html";
}

let departmentList = [];
let feesList = [];
let marksList = [];

// Add Department
function addDepartment() {
  let deptId = document.getElementById("deptId").value;
  let deptName = document.getElementById("deptName").value;

  departmentList.push({ deptId, deptName });
  displayDepartments();
  document.getElementById("deptForm").reset();
}

function displayDepartments() {
  let table = document.getElementById("deptTable");
  table.innerHTML = "";
  departmentList.forEach(d => {
    table.innerHTML += `<tr><td>${d.deptId}</td><td>${d.deptName}</td></tr>`;
  });
}

// Add Fees
function addFees() {
  let rollNo = document.getElementById("feesRollNo").value;
  let amount = document.getElementById("feesAmount").value;
  let mode = document.getElementById("feesMode").value;

  feesList.push({ rollNo, amount, mode });
  displayFees();
  document.getElementById("feesForm").reset();
}

function displayFees() {
  let table = document.getElementById("feesTable");
  table.innerHTML = "";
  feesList.forEach(f => {
    table.innerHTML += `<tr><td>${f.rollNo}</td><td>${f.amount}</td><td>${f.mode}</td></tr>`;
  });
}

// Add Marks
function addMarks() {
  let rollNo = document.getElementById("marksRollNo").value;
  let subject = document.getElementById("marksSubject").value;
  let theory = parseInt(document.getElementById("theoryMarks").value);
  let practical = parseInt(document.getElementById("practicalMarks").value) || 0;
  let total = theory + practical;

  marksList.push({ rollNo, subject, theory, practical, total });
  displayMarks();
  document.getElementById("marksForm").reset();
}

function displayMarks() {
  let table = document.getElementById("marksTable");
  table.innerHTML = "";
  marksList.forEach(m => {
    table.innerHTML += `<tr><td>${m.rollNo}</td><td>${m.subject}</td><td>${m.theory}</td><td>${m.practical}</td><td>${m.total}</td></tr>`;
  });
}

// ==================== STUDENT ====================

// Add Student (send to backend)
async function addStudent() {
  let rollNo = document.getElementById("rollNo").value;
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let mobileNo = document.getElementById("mobileNo").value;

  let student = { rollNo, name, email, mobileNo };

  let response = await fetch("http://localhost:5000/student/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });

  let result = await response.json();
  console.log(result);

  loadStudents(); // refresh table
  document.getElementById("studentForm").reset();
}

// Get Students (from backend)
async function loadStudents() {
  let response = await fetch("http://localhost:5000/student/list");
  let students = await response.json();

  let table = document.getElementById("studentTable");
  table.innerHTML = "";
  students.forEach(stu => {
    table.innerHTML += `
      <tr>
        <td>${stu.rollNo}</td>
        <td>${stu.name}</td>
        <td>${stu.email}</td>
        <td>${stu.mobileNo}</td>
      </tr>
    `;
  });
}

// ==================== STUDENT FETCH API ====================

// ✅ Add Student
async function addStudent() {
  let rollNo = document.getElementById("rollNo").value;
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let mobileNo = document.getElementById("mobileNo").value;

  let student = { rollNo, name, email, mobileNo };

  await fetch("http://localhost:5000/student/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });

  loadStudents(); // refresh
  document.getElementById("studentForm").reset();
}

// ✅ Load Students
async function loadStudents() {
  let response = await fetch("http://localhost:5000/student/list");
  let students = await response.json();

  let table = document.getElementById("studentTable");
  table.innerHTML = "";
  students.forEach(stu => {
    table.innerHTML += `
      <tr>
        <td>${stu.rollNo}</td>
        <td>${stu.name}</td>
        <td>${stu.email}</td>
        <td>${stu.mobileNo}</td>
      </tr>
    `;
  });
}

// ==================== FEES FETCH API ====================

// ✅ Add Fees
async function addFees() {
  let rollNo = document.getElementById("feesRollNo").value;
  let amount = document.getElementById("feesAmount").value;
  let mode = document.getElementById("feesMode").value;

  let fee = { rollNo, amount, mode };

  await fetch("http://localhost:5000/fees/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fee)
  });

  loadFees(); // refresh table
  document.getElementById("feesForm").reset();
}

// ✅ Load Fees
async function loadFees() {
  let response = await fetch("http://localhost:5000/fees/list");
  let fees = await response.json();

  let table = document.getElementById("feesTable");
  table.innerHTML = "";
  fees.forEach(f => {
    table.innerHTML += `<tr><td>${f.rollNo}</td><td>${f.amount}</td><td>${f.mode}</td></tr>`;
  });
}

// ==================== MARKS FETCH API ====================

// ✅ Add Marks
async function addMarks() {
  let rollNo = document.getElementById("marksRollNo").value;
  let subject = document.getElementById("marksSubject").value;
  let theory = parseInt(document.getElementById("theoryMarks").value);
  let practical = parseInt(document.getElementById("practicalMarks").value) || 0;
  let total = theory + practical;

  let mark = { rollNo, subject, theory, practical, total };

  await fetch("http://localhost:5000/marks/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(mark)
  });

  loadMarks(); // refresh table
  document.getElementById("marksForm").reset();
}

// ✅ Load Marks
async function loadMarks() {
  let response = await fetch("http://localhost:5000/marks/list");
  let marks = await response.json();

  let table = document.getElementById("marksTable");
  table.innerHTML = "";
  marks.forEach(m => {
    table.innerHTML += `
      <tr>
        <td>${m.rollNo}</td>
        <td>${m.subject}</td>
        <td>${m.theory}</td>
        <td>${m.practical}</td>
        <td>${m.total}</td>
      </tr>
    `;
  });
}
