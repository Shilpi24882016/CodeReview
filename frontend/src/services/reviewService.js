import apiRequest from "./api";

export const reviewService = {
  addReview: (codeId, reviewData) =>
    apiRequest(`/api/reviews/${codeId}`, {
      method: "POST",
      body: JSON.stringify(reviewData),
    }),

  getMyReviews: () => apiRequest("/api/reviews/my"),
};