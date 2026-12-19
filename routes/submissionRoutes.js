
const express = require("express");
const router = express.Router();

const {
  createSubmission,
  getSubmissions,
  getSubmissionById
} = require("../controllers/submission");

const authMiddleware = require("../middleware/authmiddleware");

// Create a new submission
router.post("/", authMiddleware, createSubmission);

// Get all submissions
router.get("/", authMiddleware, getSubmissions);

// Get one submission by ID
router.get("/:submissionId", authMiddleware, getSubmissionById);

module.exports = router;
