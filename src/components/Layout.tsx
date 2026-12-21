import { NavLink, Outlet, useMatch } from 'react-router';
import './Layout.css';

export function Layout() {
  const isAbout = useMatch('/about');

  return (
    <div className={isAbout ? 'layout about-layout' : 'layout'}>
      <header className="sidebar">
        <h1 className="brand">
          <svg
            width="38"
            height="38"
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="13" />
            <ellipse cx="20" cy="20" rx="20" ry="5" transform="rotate(-30 20 20)" />
          </svg>
          {isAbout ? 'Paperfolk' : 'Character Catalog'}
        </h1>

        <nav className="navigation" aria-label="Main">
          <NavLink to="/?page=1" end>
            Characters
          </NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
