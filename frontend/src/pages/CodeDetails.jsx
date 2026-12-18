import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { codeService } from "../services/codeService";
import { reviewService } from "../services/reviewService";
import { useAuth } from "../context/AuthContext";
import ReviewCard from "../components/ReviewCard";

function CodeDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [code, setCode] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [codeData] = await Promise.all([
          codeService.getCodeById(id),
        ]);

        setCode(codeData.code || codeData);

        // Reviews can also be loaded from a dedicated code reviews endpoint
        // once that endpoint is implemented in the backend.
        setReviews(codeData.reviews || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const authorId =
    typeof code?.author === "object"
      ? code.author?._id
      : code?.author;

  const isOwner = authorId && user?._id &&
    String(authorId) === String(user._id);

  const handleReview = async (e) => {
    e.preventDefault();

    if (!feedback.trim()) return;

    try {
      setSubmitting(true);

      const result = await reviewService.addReview(id, {
        feedback: feedback.trim(),
      });

      const newReview = result.review || result;
      setReviews((prev) => [newReview, ...prev]);
      setFeedback("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="status-message">Loading code...</p>;
  if (error && !code) return <p className="error-message">{error}</p>;
  if (!code) return <p className="empty-state">Code not found.</p>;

  return (
    <section className="page-container">
      <div className="page-header">
        <span className="eyebrow">{code.language}</span>
        <h1>{code.title}<span>.</span></h1>
        <p>{code.description}</p>
      </div>

      <div className="code-window">
        <div className="code-window-header">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <span>{code.language}</span>
        </div>

        <pre>
          <code>{code.code || code.codeContent}</code>
        </pre>
      </div>

      {!isOwner && (
        <div className="review-section">
          <h2>Review this code<span>.</span></h2>
          <p>Help another developer improve their solution.</p>

          <form onSubmit={handleReview}>
            <textarea
              rows="5"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Share constructive feedback and suggestions..."
              required
            />

            <button
              className="btn btn-yellow"
              disabled={submitting || !feedback.trim()}
            >
              {submitting ? "Submitting..." : "Post Review →"}
            </button>
          </form>
        </div>
      )}

      <div className="review-section">
        <h2>Community Reviews</h2>

        {reviews.length === 0 ? (
          <p className="muted-text">No reviews available yet.</p>
        ) : (
          reviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))
        )}
      </div>

      {error && <p className="error-message">{error}</p>}
    </section>
  );
}

export default CodeDetails;