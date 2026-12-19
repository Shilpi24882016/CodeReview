const express = require("express");
const router = express.Router();

const {
  createSubmission,
  getSubmissions,
  getSubmissionById,
  getMySubmissions
} = require("../controllers/submissionController");

const authMiddleware = require("../middleware/authMiddleware");

// Create submission
router.post("/", authMiddleware, createSubmission);

// Get all submissions
router.get("/", authMiddleware, getSubmissions);

// Get my submissions
router.get("/my", authMiddleware, getMySubmissions);

// Get one submission
router.get("/:submissionId", authMiddleware, getSubmissionById);

module.exports = router;