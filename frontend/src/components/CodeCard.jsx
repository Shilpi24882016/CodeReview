import { Link } from "react-router-dom";

function CodeCard({ code }) {
  const author =
    typeof code.author === "object"
      ? code.author.name
      : code.authorName || "Student";

  return (
    <article className="code-card">
      <div className="card-top">
        <span className="language-tag">
          {code.language || "JavaScript"}
        </span>
        <span className="code-symbol">{"</>"}</span>
      </div>

      <h3>{code.title}</h3>

      <p className="code-description">
        {code.description || "No description provided."}
      </p>

      <div className="code-card-footer">
        <span>By {author}</span>
        <Link to={`/codes/${code._id}`} className="view-link">
          View Code →
        </Link>
      </div>
    </article>
  );
}

export default CodeCard;