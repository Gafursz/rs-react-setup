import rick from '../assets/about/rick.jpg';
import morty from '../assets/about/morty.jpg';
import './About.css';

function Arrow() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

function AboutLinks() {
  return (
    <div className="about-links">
      <a
        href="https://github.com/Gafursz"
        aria-labelledby="about-author"
        aria-describedby="github-action"
      >
        <span className="about-badge" aria-hidden="true">
          G
        </span>
        <h3 id="about-author">Gafursz</h3>
        <p>Creator of this catalog</p>
        <span className="about-action" id="github-action">
          View GitHub profile <Arrow />
        </span>
      </a>
      <a
        href="https://rs.school/courses/reactjs"
        aria-labelledby="about-school about-course"
        aria-describedby="course-action"
      >
        <span className="about-badge" aria-hidden="true">
          RS
        </span>
        <h3 id="about-school">RS School</h3>
        <p>
          <span id="about-course">React course</span> · Task 2 · Routing
        </p>
        <span className="about-action" id="course-action">
          Explore the React course <Arrow />
        </span>
      </a>
    </div>
  );
}

export function About() {
  return (
    <div className="about-page">
      <h2>About</h2>
      <section className="about-hero">
        <div className="about-label">Character catalog</div>
        <h3>Rick &amp; Morty</h3>
        <p>
          Search for a character, see where they came from, and find out how many episodes they
          appeared in. Copy the page URL to share your discovery.
        </p>
        <div className="about-portraits">
          <img src={rick} alt="Rick Sanchez" width="176" height="176" />
          <img src={morty} alt="Morty Smith" width="164" height="164" />
        </div>
      </section>
      <AboutLinks />
      <p className="about-credit">
        Character data and portraits from{' '}
        <a href="https://rickandmortyapi.com/">
          The Rick and Morty API <span aria-hidden="true">↗</span>
        </a>
      </p>
    </div>
  );
}
