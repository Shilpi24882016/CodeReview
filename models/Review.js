
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  submission: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Submission",
    required: true
  },

  reviewer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  comment: {
    type: String,
    required: true
  }

}, { timestamps: true });

const Review = mongoose.model("Review", reviewSchema);

module.exports = Review;
