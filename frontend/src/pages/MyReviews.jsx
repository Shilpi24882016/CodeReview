import { useEffect, useState } from "react";
import { reviewService } from "../services/reviewService";
import ReviewCard from "../components/ReviewCard";

function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    reviewService
      .getMyReviews()
      .then((data) =>
        setReviews(Array.isArray(data) ? data : data.reviews || [])
      )
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="page-container">
      <div className="page-header">
        <span className="eyebrow">COMMUNITY FEEDBACK</span>
        <h1>Reviews received<span>.</span></h1>
        <p>See what other developers think about your code.</p>
      </div>

      {loading ? (
        <p className="status-message">Loading reviews...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : reviews.length === 0 ? (
        <div className="empty-state">
          <h3>No reviews yet.</h3>
          <p>Keep sharing your code and invite others to review it.</p>
        </div>
      ) : (
        <div className="review-list">
          {reviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>
      )}
    </section>
  );
}

export default MyReviews;