
const Review = require("../models/Review");
const Submission = require("../models/Submission");

// Create a new review
const createReview = async (req, res) => {
  try {
    const { submissionId, comment } = req.body;

    // Check submission
    const submission = await Submission.findById(submissionId);

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found"
      });
    }

    // Check comment
    if (!comment || !comment.trim()) {
      return res.status(400).json({
        message: "Comment is required"
      });
    }

    // Create review
    const review = new Review({
      submission: submissionId,
      reviewer: req.user.id,
      comment: comment.trim()
    });

    await review.save();

    res.status(201).json({
      message: "Review added successfully",
      review
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create review",
      error: error.message
    });
  }
};

// Get reviews for a particular submission
const getReviews = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const reviews = await Review.find({
      submission: submissionId
    })
      .populate("reviewer", "name email");

    res.status(200).json({
      reviews
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get reviews",
      error: error.message
    });
  }
};

// Get reviews received on my submissions
const getMyReviews = async (req, res) => {
  try {
    // Find my submissions
    const mySubmissions = await Submission.find({
      author: req.user.id
    }).select("_id");

    const submissionIds = mySubmissions.map(
      (submission) => submission._id
    );

    // Find reviews on my submissions
    const reviews = await Review.find({
      submission: { $in: submissionIds }
    })
      .populate("reviewer", "name email")
      .populate("submission", "title language");

    res.status(200).json({
      reviews
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get my reviews",
      error: error.message
    });
  }
};

// Export functions
module.exports = {
  createReview,
  getReviews,
  getMyReviews
};
