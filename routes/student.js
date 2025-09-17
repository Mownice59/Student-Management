const express = require("express");
const router = express.Router();

let students = []; // Temporary DB (array)

// Add Student
router.post("/add", (req, res) => {
  students.push(req.body);
  res.json({ message: "Student added", data: req.body });
});

// Get Students
router.get("/list", (req, res) => {
  res.json(students);
});

module.exports = router;
