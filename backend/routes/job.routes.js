const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");

const {
  createJob,
  getAllJobs,
  getPublicJobs,
  updateJob,
  deleteJob,
} = require("../controllers/job.controller");


// Public route
router.get("/public", getPublicJobs);

// Admin routes
router.post("/", protect, createJob);
router.get("/", protect, getAllJobs);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

module.exports = router;