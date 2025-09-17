const express = require("express");
const router = express.Router();

let departments = [];

// Add department
router.post("/add", (req, res) => {
  departments.push(req.body);
  res.json({ message: "Department added", data: req.body });
});

// Get departments
router.get("/list", (req, res) => {
  res.json(departments);
});

module.exports = router;
