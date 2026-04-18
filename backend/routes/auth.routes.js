const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
} = require("../controllers/auth.controller");

// Only for initial setup
router.post("/register", registerAdmin);

// Used by frontend
router.post("/login", loginAdmin);

module.exports = router;