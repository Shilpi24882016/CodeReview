
const Submission = require("../models/Submission");

// Create a new submission
const createSubmission = async (req, res) => {
  try {
    const { title, language, description, code } = req.body;

    if (!title || !language || !description || !code) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const submission = new Submission({
      title,
      language,
      description,
      code,
      author: req.user.id
    });

    await submission.save();

    res.status(201).json({
      message: "Submission created successfully",
      submission
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to create submission",
      error: error.message
    });
  }
};

// Get all submissions
const getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate("author", "name email");

    res.status(200).json({
      submissions
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get submissions",
      error: error.message
    });
  }
};

// Get my submissions
const getMySubmissions = async (req, res) => {
  try {
    const submissions = await Submission.find({
      author: req.user.id
    }).populate("author", "name email");

    res.status(200).json({
      submissions
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get my submissions",
      error: error.message
    });
  }
};

// Get one submission by ID
const getSubmissionById = async (req, res) => {
  try {
    const { submissionId } = req.params;

    const submission = await Submission.findById(submissionId)
      .populate("author", "name email");

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found"
      });
    }

    res.status(200).json({
      submission
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to get submission",
      error: error.message
    });
  }
};


module.exports = {
  createSubmission,
  getSubmissions,
  getMySubmissions,
  getSubmissionById
};
