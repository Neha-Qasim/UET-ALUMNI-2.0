import { Link } from 'react-router-dom';

// Shown for any address that has no page yet (for example the pages of other team members).
function NotFoundPage() {
  return (
    <section className="pagesection">
      <div className="container center">
        <h2 className="pagesectionheading">Page not found</h2>
        <p>This page is not part of this module yet.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
