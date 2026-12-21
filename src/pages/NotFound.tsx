import { Link } from 'react-router';
import './NotFound.css';

export function NotFound() {
  return (
    <section className="not-found">
      <h2>
        <span className="error-code" aria-hidden="true">
          4<span>0</span>4
        </span>
        Lost in another dimension?
      </h2>
      <p>404 — Page not found. Check the address or return to the character catalog.</p>
      <Link to="/?page=1">
        <span aria-hidden="true">←</span> Back to characters
      </Link>
    </section>
  );
}
