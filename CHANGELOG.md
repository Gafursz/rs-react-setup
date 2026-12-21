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
- **Decision & justification:** I chose query parameters because it separates the character's identity from the catalog settings. It makes it easy to keep the same page when I open and close details. Optional filters also fit naturally in a searchable catalog, and I can add more later.
- **Concepts explained:** The catalog uses `?page=2&search=rick`. The API uses `page=2&name=rick`. Its `results` array contains the characters, and `info.pages` gives the number of pages for the current search.
- **TODO:** Keep the page and search when opening `/details/:id` in Feature 4.

## 2026-12-19 — Feature 4 — Character details

- **Did:** Added a nested detail route, linked cards, a close control, loading and error states, and tests. AI used to explain and guide the implementation and tests.
- **Options considered:** The URL alternatives were compared in Feature 3.
- **Decision & justification:** I kept the character ID in the path and the list settings in the query string so I can open and close a character without losing my page or search.
- **Concepts explained:** A second Outlet renders details beside the list. The detail component reads the ID with useParams. The close link keeps the query string even on a direct visit. Changing the page or submitting a search closes the panel.
- **TODO:** Review search behavior in Feature 5.

## 2026-12-20 — Feature 5 — Search reflected in the URL

- **Did:** Reviewed the search behavior already implemented in Features 3 and 4. Browser checks with saved API responses confirmed that a new search starts on page 1, changing pages keeps the filter, and clearing the search removes it from the URL. No code changes were needed.
- **Options considered:** In Feature 3, I compared query parameters with path parameters for the catalog URL.
- **Decision & justification:** I kept search as an optional query parameter so I can open and close character details without losing my filter or page.
- **Concepts explained:** useSearchParams() reads the current filter from the URL. For example, ?page=2&search=rick loads the second page of results for “rick”. Refreshing the page or using Back and Forward restores the search shown in the URL.
- **TODO:** Add author information and a link to the RS School React course on the About page.

## 2026-12-20 — Feature 6 — About page

- **Did:** Added links to my GitHub profile and the RS School React course. I ran all 13 tests, lint, formatting and the production build successfully.
- **Options considered:** Display my first name, full name or GitHub username.
- **Decision & justification:** I chose Gafursz as the author name. It matches the username on the linked GitHub profile.
- **Concepts explained:** React Router handles navigation to /about inside the app. The two external links use HTML <a> elements.
- **TODO:** Add a clear 404 message and a link back to the catalog for unknown routes.

## 2026-12-20 — Feature 7 — 404 page

- **Did:** Updated the existing wildcard route with a 404 message and a link back to the catalog. AI assistance supplied the page styling, routing changes and a test of the return link.
- **Options considered:** This step uses the shared layout from Feature 2 and the URL structure from Feature 3.
- **Decision & justification:** The catalog starts at `/?page=1`, so the return link works even when someone opens an unknown URL directly.
- **Concepts explained:** The `*` route handles unmatched paths. A path such as `/details/999999` still matches the details route, where the panel handles a missing character.
- **TODO:** Review unit test coverage in Feature 8.

## 2026-12-20 — Feature 8 — Organize unit tests

- **Did:** Reviewed the 14 existing tests for routing, pagination, search, character details, error handling and the 404 page. AI assistance reorganized them and updated the Vitest and TypeScript configuration.
- **Options considered:** Keep one test file or split the tests by component and page.
- **Decision & justification:** I chose the same structure as my weather task. The startup check stays in `tests/App.test.tsx`, and the other tests are grouped by the part of the catalog they cover.
- **Concepts explained:** `tests/test-utils.tsx` shares the in-memory router and mocked network setup. Each test starts with a fresh mock response. Vitest runs the unit tests separately from the Playwright tests in `e2e/`.
- **TODO:** Plan the Playwright user journeys and test structure for Feature 9.

## 2026-12-21 — Feature 9 — Playwright test structure

- **Did:** Planned four browser tests for pagination, opening and closing character details, searching, and returning to the catalog from a 404 page.
- **Options considered:** Inline selectors and the Page Object Model.
- **Decision & justification:** I chose inline selectors because they are simple to write, understand and debug. For a small application like this catalog, I can use fewer files and less code without adding another layer of architecture.
- **Concepts explained:** An inline locator identifies a control directly in the test. For example, Playwright can find the next page button by its role and accessible name. The test can then check both the URL and the results on screen.
- **TODO:** Write the four tests in e2e/ and run them headlessly against the production build.

## 2026-12-21 — Feature 9 — API mocking in Playwright

- **Did:** Ran the five browser tests three times with five workers and then with one worker. Six runs failed in parallel and two failed with one worker. A Playwright trace showed that the browser blocked the page 2 response because it lacked the required CORS header. I used AI to help diagnose the trace and prepare a shared mock helper.
- **Options considered:** Live API requests or mocked responses in Playwright.
- **Decision & justification:** I chose API mocking for Playwright E2E tests because it makes tests more stable, predictable, and independent of external API availability. It allows me to control response data and test different scenarios, including pagination, searching, character details, and error handling. The disadvantage is that mocked tests cannot verify real API integration, so I will also check the application manually using the live API.
- **Concepts explained:** Playwright intercepts matching requests with `page.route()` and supplies test data with `route.fulfill()`. The browser still runs the built app and follows its real routes.
- **Verification:** After introducing API mocking, all 15 repeated
  test runs passed with five parallel workers in 8.7 seconds.
  The standard Playwright suite also passed all five tests.
- **TODO:** Verify the application manually against the live API
  and prepare for deployment.

## 2026-12-21 — Live API verification and favicon

- **Manual verification:** I ran the production preview with the live Rick and Morty API. I checked pagination, search, empty results, profile links, refresh, closing a profile, Back and Forward navigation, About links and the 404 return link. All checks passed locally.
- **Testing:** All 14 unit tests and 5 Playwright tests passed. Statement coverage reached 98.30%. I removed the invalid `waituntil` option from the close link locator and added the ringed planet favicon.
- **AI assistance:** AI provided implementation examples and explained styling, Playwright test snippets, a shared mock API helper. It also helped diagnose the CORS error in the Playwright trace. I chose the router, routing mode, URL structure, inline selectors and mock strategy, and ran the checks locally.
- **Next:** Deploy the built app with an SPA fallback. Verify direct links and page refreshes on the deployed site, then open a pull request from `routing_Gafursz` into `routing`.
