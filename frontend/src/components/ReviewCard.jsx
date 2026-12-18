function ReviewCard({ review }) {
  const reviewer =
    typeof review.reviewer === "object"
      ? review.reviewer.name
      : review.reviewerName || "Student";

  return (
    <article className="review-card">
      <div className="review-heading">
        <div className="avatar">
          {reviewer.charAt(0).toUpperCase()}
        </div>

        <div>
          <h4>{reviewer}</h4>
          <span className="muted-text">Code reviewer</span>
        </div>
      </div>

      <p>{review.feedback || review.comment}</p>
    </article>
  );
}

export default ReviewCard;