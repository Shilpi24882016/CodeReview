
import apiRequest from "./api";

export const reviewService = {
  addReview: (codeId, reviewData) =>
    apiRequest("/api/reviews", {
      method: "POST",
      body: JSON.stringify({
        ...reviewData,
        submissionId: codeId,
      }),
    }),

  getReviews: (codeId) =>
    apiRequest(`/api/reviews/${codeId}`),

  getMyReviews: () =>
    apiRequest("/api/reviews/my"),
};
