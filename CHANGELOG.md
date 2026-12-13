## 2026-12-07 — Application architecture

- **Did:** Developed the Weather Dashboard using React functional components and TypeScript with substantial AI implementation assistance.
- **Options considered:** Keeping most of the application logic inside App.tsx or separating responsibilities into smaller components.
- **Decision & justification:** Chose a modular architecture because smaller files are easier to read, understand and maintain.
- **Concepts explained:** Functional components, props, component composition, separation of concerns and controlled inputs.

## 2026-12-08 — State management

- **Did:** Implemented search input, temperature unit selection, weather results and saved-city state.
- **Options considered:** useState and useReducer.
- **Implementation:** Used useState for local component state and shared saved-city state.
- **Concepts explained:** State updates, immutable arrays, props, state setters and lifting state up.
- **Decision & justification:** The original implementation used useState with AI assistance. My independent justification for choosing it still needs to be recorded.

## 2026-12-09 — Weather API integration

- **Did:** Integrated the Open-Meteo Geocoding and Forecast APIs.
- **Implementation:** Used fetch, async/await, TypeScript types, HTTP error handling and response validation.
- **Concepts explained:** API requests, promises, JSON responses, generics and asynchronous error handling.

## 2026-12-10 — Initial state and temperature units

- **Did:** Implemented Celsius and Fahrenheit selection and removed the predefined city.
- **Decision & justification:** Chose an empty initial search so users can select their own location without an automatic weather request.
- **Implementation:** Stored temperatures in Celsius and converted them for display according to the selected units.
- **Concepts explained:** Union types, controlled forms, conditional rendering and temperature conversion.

## 2026-12-11 — Local Storage

- **Did:** Implemented a reusable useLocalStorage hook for saved-city persistence.
- **Implementation:** Used lazy state initialization, JSON serialization, useEffect and error handling.
- **Concepts explained:** Custom hooks, persistent state, effect dependencies and data validation.

## 2026-12-12 — Effect cleanup and error recovery

- **Did:** Implemented request cancellation, loading states, API error messages and an Error Boundary.
- **Implementation:** Used AbortController and effect cleanup to cancel outdated requests and prevent stale results from updating the application.
- **Concepts explained:** Component lifecycle, effect cleanup, race conditions, asynchronous requests and Error Boundaries.

## 2026-12-11 — Source code refactoring

- **Options considered:** Reorganizing the existing implementation without changing functionality or rewriting the API service and request architecture.
- **Decision & justification:** Chose to preserve the existing implementation and reorganize it into smaller files. This reduced the complexity of individual files without requiring a complete rewrite.
- **Did:** Separated components, hooks, services, utilities and shared TypeScript types.
- **Concepts explained:** Separation of concerns, named exports, type imports and module organization.
- **Verification:** All 20 existing tests passed after refactoring.

## 2026-12-12 — TypeScript compatibility

- **Did:** Resolved three TypeScript compilation errors caused by Promise.withResolvers().
- **Options considered:** Updating the TypeScript library configuration to ES2024 or using a compatible promise helper.
- **Implementation:** Replaced Promise.withResolvers() with a deferred() helper compatible with ES2022, following AI guidance.
- **Concepts explained:** Promise resolution, TypeScript generics and ECMAScript compatibility.
- **Verification:** TypeScript compilation and production build passed.

## 2026-12-12 — Test organization

- **Options considered:** Shortening the existing combined test files or separating tests according to their responsibilities.
- **Decision & justification:** Chose separate test files because smaller, independently understandable files make the testing structure easier to navigate.
- **Did:** Created a dedicated tests directory outside src and separated integration, hook and utility tests.
- **Implementation:** Extracted reusable mock responses, rendering helpers and test setup into test-utils.tsx.
- **Configuration:** Added tests to the TypeScript include list to preserve test type-checking.
- **Concepts explained:** Integration testing, unit testing, mocking, test isolation, asynchronous assertions and code coverage.

## 2026-12-13 — Automated verification

- **Did:** Executed the harness, lint, formatting, coverage and production build commands.
- **Results:**
  - AI coaching harness: passed.
  - Lint warnings: 0.
  - Lint errors: 0.
  - Formatting: passed.
  - Test files: 7/7 passed.
  - Automated tests: 20/20 passed.
  - Statement coverage: 100%.
  - Branch coverage: 95.83%.
  - Function coverage: 100%.
  - Line coverage: 100%.
  - TypeScript compilation: passed.
  - Production build: passed.
- **Note:** The latest coverage report includes shared testing utilities.
- **TODO:** Complete manual browser verification, deployment and submission.
