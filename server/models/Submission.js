
const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  language: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  code: {
    type: String,
    required: true
  },

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }

}, { timestamps: true });

const Submission = mongoose.model("Submission", submissionSchema);

module.exports = Submission;
