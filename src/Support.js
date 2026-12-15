import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { CONTACT_EMAIL, MAILTO_CONTACT } from './config';
import './Support.css';

export default function Support() {
  return (
    <div className="app">
      <header className="legal-header">
        <Link to="/" className="legal-back-link" aria-label="Back to FocusZone home">
          <BrandLogo />
          FocusZone
        </Link>
      </header>
      <main className="support-page">
        <h1>FocusZone support</h1>
        <p>Have a question or found a bug? Email Harvey directly.</p>
        <a href={MAILTO_CONTACT}>{CONTACT_EMAIL}</a>
        <p>
          For a bug report, include your iPhone model, iOS version and what
          happened. Please leave out passwords and private Screen Time data.
        </p>
      </main>
      <footer className="support-links">
        <Link to="/privacy">Privacy Policy</Link>
        <Link to="/terms">Terms of Use</Link>
      </footer>
    </div>
  );
}
