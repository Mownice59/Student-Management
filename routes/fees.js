const express = require("express");
const router = express.Router();

let fees = [];

// Add fees
router.post("/add", (req, res) => {
  fees.push(req.body);
  res.json({ message: "Fees added", data: req.body });
});

// Get fees
router.get("/list", (req, res) => {
  res.json(fees);
});

module.exports = router;
