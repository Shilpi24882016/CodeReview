
// Create a new review
const createReview = async (req, res) => {
  try {
    const { submissionId, comment } = req.body;

   
    const submission = await Submission.findById(submissionId);

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found"
      });
    }

  
    if (!comment || !comment.trim()) {
      return res.status(400).json({
        message: "Comment is required"
      });
    }

  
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

const getReviews = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const reviews = await Review.find({
      submission: submissionId
    }).populate("reviewer", "name email");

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


module.exports = {
  createReview,
  getReviews
};

const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Token not provided"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
};

module.exports = authMiddleware;
