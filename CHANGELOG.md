# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Feature 1: Project setup

- **Did:** Set up the Character Catalog project, installed React Router, and verified the build, linting, formatting, and AI coaching harness.
- **Options considered:** React Router and TanStack Router.
- **Decision & justification:** I chose React Router because of its relatively gentle learning curve and simple setup. As a beginner, I find it easier to understand which URL renders which component. Its basic syntax also looks similar to ordinary React components, which helps me understand routing fundamentals.
- **Concepts explained:** Client-side routing, router selection, and project dependencies.
- **TODO:** Choose between Declarative Mode and Data Mode and implement the nested layout.

## 2026-12-19 — Feature 2: Router and nested layout

- **Did:** Reviewed React Router modes and selected Declarative Mode.
- **Options considered:** Declarative Mode and Data Mode.
- **Decision & justification:** I chose React Router's Declarative Mode because it is easier to learn and understand, less initial configuration, familiar React hooks. It provides all the routing features required for this application with a straightforward configuration. I want to strengthen my understanding of React hooks, URL parameters and manual data fetching while keeping the routing structure simple.
- **Concepts explained:** Client-side routing, Declarative Mode, Data Mode, nested routes and Outlet.
- **TODO:** Configure BrowserRouter, create a shared layout and implement nested routes.

## 2026-12-19 — Feature 3 — Catalog URLs and API requests

- **Did:** Chose the URL structure for the catalog and tested how page and search values map to requests to the Rick and Morty API.
- **Options considered:** Query parameters for page and search with a dynamic detail route, or path parameters for both page and character ID.
- **Decision & justification:** I chose Option A because it separates the character's identity from the catalog settings. It makes it easy to keep the same page when I open and close details. Optional filters also fit naturally in a searchable catalog, and I can add more later.
- **Concepts explained:** The catalog uses `?page=2&search=rick`. The API uses `page=2&name=rick`. Its `results` array contains the characters, and `info.pages` gives the number of pages for the current search.
- **TODO:** Keep the page and search when opening `/details/:id` in Feature 4.

## 2026-12-19 — Feature 4 — Character details

- **Did:** Added a nested detail route, linked cards, a close control, loading and error states, and tests. AI used to explain and guide the implementation and tests.
- **Options considered:** The URL alternatives were compared in Feature 3.
- **Decision & justification:** I kept the character ID in the path and the list settings in the query string so I can open and close a character without losing my page or search.
- **Concepts explained:** A second Outlet renders details beside the list. The detail component reads the ID with useParams. The close link keeps the query string even on a direct visit. Changing the page or submitting a search closes the panel.
- **TODO:** Review search behavior in Feature 5.
