import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { codeService } from "../services/codeService";
import CodeCard from "../components/CodeCard";

function Dashboard() {
  const { user } = useAuth();

  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCodes = async () => {
      try {
        const data = await codeService.getAllCodes();
        setCodes(Array.isArray(data) ? data : data.codes || data.submissions || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCodes();
  }, []);

  return (
    <section className="page-container">
      <div className="welcome-banner">
        <div>
          <span className="eyebrow">YOUR DEVELOPER SPACE</span>
          <h1>
            Hey, {user?.name || "Developer"}<span>!</span>
          </h1>
          <p>Ready to learn something new today?</p>
        </div>

        <Link to="/submit-code" className="btn btn-yellow">
          + Submit Your Code
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>💻</span>
          <h2>{codes.length}</h2>
          <p>Total Submissions</p>
        </div>

        <div className="stat-card">
          <span>👨‍💻</span>
          <h2>Community</h2>
          <p>Learn from other students</p>
        </div>

        <div className="stat-card">
          <span>⭐</span>
          <h2>Feedback</h2>
          <p>Improve your coding skills</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">COMMUNITY</span>
          <h2>Recent submissions</h2>
        </div>

        <Link to="/codes" className="view-link">View All →</Link>
      </div>

      {loading ? (
        <p className="status-message">Loading submissions...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : codes.length === 0 ? (
        <div className="empty-state">
          <h3>No submissions yet!</h3>
          <p>Be the first to share your code with the community.</p>
          <Link to="/submit-code" className="btn btn-yellow">
            Submit Code
          </Link>
        </div>
      ) : (
        <div className="code-grid">
          {codes.slice(0, 3).map((code) => (
            <CodeCard key={code._id} code={code} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Dashboard;