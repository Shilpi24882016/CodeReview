import { useEffect, useState } from "react";
import CodeCard from "../components/CodeCard";
import { codeService } from "../services/codeService";

function AllSubmissions() {
  const [codes, setCodes] = useState([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCodes = async () => {
      try {
        const data = await codeService.getAllCodes();

        setCodes(
          Array.isArray(data) ? data : data.codes || data.submissions || [],
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCodes();
  }, []);

  const languages = [
    "All",
    ...new Set(codes.map((code) => code.language).filter(Boolean)),
  ];

  const filteredCodes = codes.filter((code) => {
    const matchesSearch = code.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesLanguage = language === "All" || code.language === language;

    return matchesSearch && matchesLanguage;
  });

  return (
    <section className="page-container">
      <div className="page-header">
        <span className="eyebrow">EXPLORE COMMUNITY</span>
        <h1>
          All Code Submissions<span>.</span>
        </h1>
        <p>
          Explore solutions shared by other students, learn new approaches and
          improve your coding skills.
        </p>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search code by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          {languages.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="section-heading">
        <h2>Explore submissions</h2>
        <span>{filteredCodes.length} submissions</span>
      </div>

      {loading ? (
        <p className="status-message">Loading submissions...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : filteredCodes.length === 0 ? (
        <div className="empty-state">
          <h3>No submissions found!</h3>
          <p>Try another search or language filter.</p>
        </div>
      ) : (
        <div className="code-grid">
          {filteredCodes.map((code) => (
            <CodeCard key={code._id} code={code} />
          ))}
        </div>
      )}
    </section>
  );
}

export default AllSubmissions;
