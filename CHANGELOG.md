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

I chose live API requests because I want to gain more experience
working with external APIs and asynchronous JavaScript. This approach
allows me to practice loading and error handling, manage asynchronous
actions in Zustand and receive updated product information when
available. It also provides useful preparation for Task 4.

### Implementation progress — Product fetching and rendering

- Defined the Product TypeScript interface.
- Created an API service for fetching products from Fake Store API.
- Implemented asynchronous product loading in Zustand.
- Added idle, loading, success and error states.
- Implemented retry functionality for failed requests.
- Created reusable ProductCard and ProductList components.
- Displayed product images, titles, ratings and prices.
- Successfully fetched 20 products from the API.

### Concepts learned

- Asynchronous Zustand actions.
- Fetch API and async/await.
- Conditional rendering.
- React useEffect.
- TypeScript component props.
- Rendering lists using map() and unique keys.
- Component separation and reusability.

### AI assistance

Used AI to understand asynchronous state management,
review implementation examples and troubleshoot
TypeScript, linting and runtime errors.

### Next steps

- Implement category filtering.
- Implement shopping cart functionality.
