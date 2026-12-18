import "../styles/auth.css";

function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <section className="auth-info">
        <h2>CodeReview</h2>

        <h1>
          Write Code.
          <br />
          Get Feedback.
          <br />
          <span>Grow Together.</span>
        </h1>

        <p>
          A platform built for developers to share their code,
          receive valuable feedback, and improve their coding skills.
        </p>

        <div className="features">
          <p>✓ Share your code with developers</p>
          <p>✓ Get meaningful code reviews</p>
          <p>✓ Explore other submissions</p>
          <p>✓ Learn and grow together</p>
        </div>

        <div className="auth-footer">
          Built for developers, by developers.
        </div>
      </section>

      {/* Right section */}
      <section className="auth-form-section">
        {children}
      </section>

    </div>
  );
}

export default AuthLayout;