import { useEffect, useState } from "react";
import CodeCard from "../components/CodeCard";
import { codeService } from "../services/codeService";

function MySubmissions() {
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyCodes = async () => {
    try {
      const data = await codeService.getMyCodes();
      setCodes(Array.isArray(data) ? data : data.codes || data.submissions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCodes();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this submission?"
    );

    if (!confirmed) return;

    try {
      await codeService.deleteCode(id);
      setCodes((prev) => prev.filter((code) => code._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="page-container">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR WORK</span>
          <h1>My submissions<span>.</span></h1>
          <p>Manage and explore the code you have shared.</p>
        </div>
      </div>

      {loading ? (
        <p className="status-message">Loading your submissions...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : codes.length === 0 ? (
        <div className="empty-state">
          <h3>You haven't submitted any code yet.</h3>
          <a href="/submit-code" className="btn btn-yellow">
            Submit Your First Code
          </a>
        </div>
      ) : (
        <div className="code-grid">
          {codes.map((code) => (
            <div key={code._id}>
              <CodeCard code={code} />
              <button
                className="btn btn-danger btn-small delete-button"
                onClick={() => handleDelete(code._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default MySubmissions;