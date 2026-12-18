import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { codeService } from "../services/codeService";

function SubmitCode() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    language: "JavaScript",
    description: "",
    code: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await codeService.submitCode(form);
      navigate("/my-submissions");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-container form-page">
      <div className="page-header">
        <span className="eyebrow">SHARE YOUR KNOWLEDGE</span>
        <h1>Submit your code<span>.</span></h1>
        <p>Share your solution and let other developers review it.</p>
      </div>

      <form className="submission-form" onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <label>Project / Problem Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Two Sum Problem"
          required
        />

        <label>Programming Language</label>
        <select
          name="language"
          value={form.language}
          onChange={handleChange}
        >
          {["JavaScript", "Python", "Java", "C++", "C", "TypeScript", "Other"].map(
            (language) => (
              <option key={language}>{language}</option>
            )
          )}
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Explain what your code does..."
          rows="4"
          required
        />

        <label>Code Content</label>
        <textarea
          className="code-input"
          name="code"
          value={form.code}
          onChange={handleChange}
          placeholder="// Write or paste your code here..."
          rows="12"
          required
        />

        <button className="btn btn-yellow btn-full" disabled={loading}>
          {loading ? "Submitting..." : "Submit Code →"}
        </button>
      </form>
    </section>
  );
}

export default SubmitCode;