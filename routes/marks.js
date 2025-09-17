const express = require("express");
const router = express.Router();

let marks = [];

// Add marks
router.post("/add", (req, res) => {
  marks.push(req.body);
  res.json({ message: "Marks added", data: req.body });
});

// Get marks
router.get("/list", (req, res) => {
  res.json(marks);
});

module.exports = router;
