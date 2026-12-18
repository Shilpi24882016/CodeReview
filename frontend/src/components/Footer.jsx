function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Code<span>Review.</span></h3>
        <p>Learn together. Review together. Grow together.</p>
      </div>

      <p className="copyright">
        © {new Date().getFullYear()} CodeReview. Built by developers.
      </p>
    </footer>
  );
}

export default Footer;