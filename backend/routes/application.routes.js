const express = require("express");
const router = express.Router();

const protect = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

const {
  applyJob,
  getApplications,
  updateStatus,
  deleteApplication,
  getApplicationStats,
} = require("../controllers/application.controller");


// ✅ Public
router.post("/apply/:jobId", upload.single("resume"), applyJob);


// ✅ Admin
router.get("/", protect, getApplications);
router.get("/stats", protect, getApplicationStats);
router.put("/:id/status", protect, updateStatus);
router.delete("/:id", protect, deleteApplication);

module.exports = router;