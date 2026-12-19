
const express = require("express");
const router = express.Router();

const {
  createReview,
  getReviews,
  getMyReviews
} = require("../controllers/reviewController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createReview);
router.get("/my", authMiddleware, getMyReviews);
router.get("/:submissionId", authMiddleware, getReviews);

module.exports = router;
