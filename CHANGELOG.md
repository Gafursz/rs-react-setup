# Decision log — Mini-shop (Task 3)

## 2026-12-26 — Feature 1: Project Setup

### Completed

- Cloned the existing rs-react-setup repository.
- Created the state-management_Gafursz working branch
  from the state-management branch.
- Installed dependencies using pnpm.
- Verified the Vite development server.
- Verified Husky and the AI coaching harness.
- Successfully completed linting, formatting,
  unit testing, coverage and production build checks.

### Technical stack

- React 19
- TypeScript
- Vite
- Oxlint
- Oxfmt
- Husky
- Vitest
- React Testing Library
- Playwright

### AI assistance

Used AI to understand the task requirements, review
the project setup steps and interpret terminal output.

### Next steps

- Define the Mini-shop concept and visual design.
- Evaluate Redux Toolkit and Zustand.
- Decide on the product data source.
- Plan the application architecture.

## 2026-12-27 — Feature 2: State Library Setup

### Completed

- Installed Zustand 5.1.1.
- Created a centralized Zustand store using TypeScript.
- Defined the ShopState interface.
- Implemented selectedCategory state and setCategory action.
- Integrated Zustand into the App component.
- Used individual selectors to subscribe to specific store values.
- Verified state updates through category selection buttons.
- Added a component test for category selection and resetting.

### Decision 1 — State management library

**Options considered:** Redux Toolkit and Zustand.

**Decision:** Zustand.

**Justification:**

I chose Zustand because it provides lightweight global state
management with less initial configuration. It gives me
flexibility in organizing the application and allows server
state to be managed independently with TanStack Query in Task 4.

### Decision 2 — Store architecture

**Options considered:** Single store and separate stores.

**Decision:** Single Zustand store.

**Justification:**

I chose a single store because I am learning state management
and want to keep the initial architecture simple and easy
to understand.

### Concepts learned

- Global state management.
- Zustand store creation.
- State and actions.
- Selective subscriptions using selectors.
- Component re-rendering.
- TypeScript interfaces.

### Testing and verification

- Unit tests: 2 passed.
- Statement coverage: 100%.
- Function coverage: 100%.
- Line coverage: 100%.
- Production build passed.

### AI assistance

Used AI to compare state management libraries, understand
Zustand concepts, receive implementation examples.

### Next steps

- Begin Feature 3: Products and cart in the store.

## 2026-12-27 — Feature 3: Products and Cart in the Store

### Decision 1 — Product data source

**Options considered:** Local products.json and live Fake Store API requests.

**Decision:** Fetch products directly from Fake Store API.

**Justification:**

I chose live API requests to gain experience working with external
APIs, asynchronous JavaScript and Zustand actions. This approach
allows me to practice loading and error handling, receive updated
product information and prepare for Task 4.

### Decision 2 — Category filtering

**Options considered:** Client-side and server-side filtering.

**Decision:** Server-side filtering.

**Justification:**

I chose server-side filtering because it allows the application
to request products belonging to a selected category. This approach
is suitable for larger e-commerce applications, can reduce browser
memory usage and provides experience with dynamic API requests.

### Decision 3 — Handling overlapping API requests

**Options considered:** Disabling category buttons during loading
and cancelling previous requests using AbortController.

**Decision:** AbortController with a stale-response guard.

**Justification:**

I chose AbortController because it allows users to switch categories
without waiting for previous requests to finish. The stale-response
guard prevents outdated responses from replacing the latest selected
category. This also helped me understand race conditions in
asynchronous JavaScript.

### Decision 4 — Component testing strategy

**Options considered:** Separate and combined component tests.

**Decision:** Test ProductList and ProductCard together.

**Justification:**

I chose combined component testing to reduce repetitive test code,
simplify maintenance and verify how both components work together
when displaying product information.

### Decision 5 — API testing strategy

**Options considered:** Vitest fetch mocking and Mock Service Worker (MSW).

**Decision:** Mock fetch using Vitest.

**Justification:**

I chose Vitest because it was already installed in the project and
allows me to simulate successful and unsuccessful API responses
without additional dependencies or live network requests.

### Implementation progress

- Defined the Product TypeScript interface.
- Created an API service for fetching products.
- Implemented asynchronous product loading in Zustand.
- Added idle, loading, success and error states.
- Implemented retry functionality for failed requests.
- Created reusable ProductCard, ProductList and CategoryFilter components.
- Implemented server-side filtering with five category buttons.
- Added request cancellation and stale-response protection.
- Prevented duplicate API requests.

### Automated testing

- Tested product rendering, images, ratings, prices and empty lists.
- Tested successful, unsuccessful and invalid API responses.
- Verified category-specific requests and AbortSignal forwarding.
- Isolated App tests from live API requests.
- Reset Zustand state before each App test.
- Tested error handling and retry functionality.

### Manual testing

Used Chrome DevTools to simulate slow and offline network conditions.
Verified category switching, request cancellation, duplicate request
prevention and successful recovery after restoring connectivity.

### Concepts learned

- Asynchronous Zustand actions and conditional rendering.
- Dynamic API requests and server-side filtering.
- AbortController, AbortSignal and race conditions.
- Component reusability and selective subscriptions.
- API mocking, test isolation and asynchronous testing.
- Code coverage analysis and network debugging.

### Testing and verification

- Test files: 3 passed.
- Unit tests: 11 passed.
- Statement coverage: 94.11%.
- Branch coverage: 85.18%.
- Function coverage: 100%.
- Line coverage: 93.33%.
- TypeScript and formatting checks passed.
- Linting passed with zero warnings and errors.
- Production build passed.

### AI assistance

Used AI to compare implementation and testing approaches,
understand asynchronous state management, request cancellation
and race conditions, receive code examples, troubleshoot
TypeScript and runtime errors, and interpret testing and
coverage reports.

### Next steps

- Implement shopping cart state management.
- Implement cart actions and quantity controls.
- Connect product cards to the shopping cart.
- Verify selective component subscriptions.
