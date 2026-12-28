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

### Decision 6 — Shopping cart data structure

**Options considered:** Array of cart items and an object keyed
by product ID.

**Decision:** Object keyed by product ID with quantities as values.

**Justification:**

I chose an object keyed by product ID because it allows direct
access to individual quantities without searching an array.
It prevents duplicate entries, simplifies quantity updates
and allows each product card to subscribe to its own quantity
using Zustand selectors.

### Decision 7 — Retaining product information

**Options considered:** Maintaining a product dictionary in
Zustand and fetching missing product details on demand.

**Decision:** Maintain a separate productsById dictionary.

**Justification:**

I chose a product dictionary because it provides fast product
lookups with O(1) average complexity and avoids additional API
requests for previously loaded products. It simplifies subtotal
and total calculations and keeps product information available
across category changes and temporary network failures.
It also allows me to practice normalized state management.

### Decision 8 — Shopping cart actions

**Options considered:** Separate cart actions and a single
quantity update action.

**Decision:** Implement separate addToCart, decreaseQuantity
and removeFromCart actions.

**Justification:**

I chose separate cart actions because they are easier to
understand, maintain and debug. Each action has a clear
responsibility, and keeping quantity calculations inside
Zustand simplifies React components and makes individual
actions easier to test.

### Decision 9 — Quantity decrease behavior

**Options considered:** Automatically removing products when
quantity reaches zero and disabling the decrease button when
quantity reaches one.

**Decision:** Automatically remove products when their
quantity reaches zero.

**Justification:**

I chose automatic removal because it simplifies user interactions,
reduces the number of buttons required on product cards and
keeps the interface clean. When the quantity reaches zero,
the product is removed from the cart and the Add to cart
button becomes available again.

## 2026-12-28 — Feature 4: Cart Summary and Flyout

### Decision 1 — Cart totals

**Options considered:** Storing totals in Zustand and calculating
totals dynamically.

**Decision:** Calculate totals dynamically.

**Justification:**

I chose to calculate totals from product prices and quantities
to avoid storing duplicate information and keep totals accurate
whenever the cart changes.

### Decision 2 — Cart visibility

**Options considered:** Local React state and Zustand.

**Decision:** Manage cart visibility through Zustand.

**Justification:**

I chose Zustand so different components can open and close
the cart without passing props through multiple components.

### Decision 3 — Navigation

**Options considered:** React Router and native hash navigation.

**Decision:** Native hash navigation.

**Justification:**

I chose hash navigation because the application only needs
simple navigation between views. It avoids additional dependencies,
keeps the implementation lightweight and supports browser
back and forward navigation.

### Implementation progress

- Created reusable CartButton, CartPanel and CartItem components.
- Implemented dynamic item counts and cart totals.
- Created reusable quantity controls.
- Implemented individual product removal.
- Added an empty cart state.
- Preserved cart contents across category navigation.
- Implemented responsive desktop and mobile cart layouts.
- Added Escape key and Continue shopping functionality.
- Implemented currency formatting.

### Concepts learned

- Derived state and Zustand selectors.
- Selective subscriptions and useShallow.
- Native hash navigation and hashchange events.
- Responsive layouts and conditional rendering.
- Currency formatting using Intl.NumberFormat.
- Component integration testing.

### Testing and verification

- Test files: 4 passed.
- Unit tests: 19 passed.
- Statement coverage: 93.75%.
- Branch coverage: 80.76%.
- Function coverage: 96.96%.
- Line coverage: 94.02%.
- TypeScript, formatting and linting checks passed.
- Production build passed.

### AI assistance

Used AI to compare implementation approaches, understand
derived state and navigation including generating implementation code,
review component integration and interpret testing results.
I selected the implementation decisions and verified the
application locally.

### Next steps

- Implement light and dark themes using React Context API.

## 2026-12-28 — Feature 5: Theme via Context API

### Decision 1 — Default theme

**Options considered:** Default light mode and system preference detection.

**Decision:** Default light mode.

**Justification:**

I chose light mode as the default because it simplifies implementation,
provides a consistent initial appearance and requires less code.

### Decision 2 — Theme styling

**Options considered:** CSS variables and conditional CSS classes.

**Decision:** CSS variables.

**Justification:**

I chose CSS variables because they allow me to manage theme colors
centrally, reduce duplicated styles and maintain the existing layout.

### Decision 3 — Theme switch design

**Options considered:** Single toggle button and two-button switch.

**Decision:** Single toggle button.

**Justification:**

I chose a single toggle button because it is simple, compact,
easy to implement and requires less space in the header.

### Decision 4 — Theme persistence

**Options considered:** React state only and localStorage persistence.

**Decision:** React state only.

**Justification:**

Theme persistence is optional for this task. I decided to keep
the implementation simple and reset the theme to light mode
when the application reloads.

### Implementation progress

- Created ThemeContext and ThemeProvider.
- Implemented theme switching using React Context API.
- Added a single sun/moon toggle button before the cart.
- Implemented CSS variables for both themes.
- Applied theme changes across the entire application.
- Preserved the existing layout and cart functionality.

### Concepts learned

- React Context API.
- createContext, useContext and Context Provider.
- Managing shared state with useState.
- Synchronizing theme attributes using useEffect.
- CSS custom properties.
- Testing theme switching and default state.

### Testing and verification

- Test files: 5 passed.
- Unit tests: 21 passed.
- Statement coverage: 93.71%.
- Branch coverage: 81.39%.
- Function coverage: 97.22%.
- Line coverage: 93.91%.
- TypeScript, formatting and linting checks passed.
- Production build passed.

### AI assistance

Used AI to compare theme implementation approaches, generate
design mockups, guide me to create
automated tests and interpret verification results.
I selected the design decisions and verified the implementation locally.

### Next steps

- Explain the rationale for using Context for the theme
  and Zustand for the shopping cart.

## 2026-12-28 — Feature 6: Context vs Store Rationale

### Why React Context API for theme management?

I chose React Context API because the theme is a global UI
preference that affects the entire application and changes
relatively infrequently.

Context allows components to access and update the theme
without passing props through multiple component levels.

When the provided context value changes, all components
consuming it re-render. This is acceptable for theme management
because the application's appearance needs to update consistently.

### Why Zustand for shopping cart management?

I chose Zustand because the shopping cart contains frequently
changing state, including product quantities, selected items
and cart visibility.

Different components require access to different parts of this
state. Zustand allows me to centralize cart logic, organize
actions and manage updates efficiently.

Its built-in persist middleware will also simplify cart
persistence in Feature 7.

### Performance advantage of selective subscriptions

Zustand allows components to subscribe to specific parts
of the store using selectors.

For example, each product's quantity controls subscribe to
their own quantity, while the header subscribes to the total
number of items and the total price.

When one product's quantity changes, unrelated product cards
can avoid unnecessary re-renders because their selected
values remain unchanged.

React Context re-renders all consumers whenever its provided
value changes. Selective subscriptions make Zustand suitable
for frequently updated cart state.

### AI assistance

Used AI to review my explanation, verify technical accuracy
and improve the structure and readability of my rationale.

## 2026-12-28 — Feature 7: Cart persistence

### Decisions

- Use Zustand's persist middleware with localStorage so the cart is restored
  automatically when the store starts.
- Save quantities and product details only for items in the cart. This lets
  the cart display names and calculate totals even when the current category
  contains different products.
- Refresh saved details when a normal catalog request returns a matching
  product. This avoids extra requests. Until then, the cart shows the last
  known price, which may be outdated.
- Keep the cart panel closed on reload and leave the theme, active category,
  request status and calculated totals out of the saved data.

### Verification

- All 24 tests passed across six files. Line coverage reached 93.56%.
- TypeScript, linting, formatting and the production build passed.
- A Chromium check with mocked API responses confirmed the cart survives a
  reload and an API failure. A price change updated the total when the
  matching category loaded. Removed items stayed out of the cart on reload.

### AI assistance

I selected the persistence and price update strategies, AI explained and guided me to generated the
store changes and tests and checked the behavior in a browser.

## 2026-12-28 — Feature 8: Unit Tests

### Implementation and verification

Reviewed the existing automated tests covering Zustand actions,
cart selectors, product components, API requests, cart persistence
and React Theme Context.

All 24 unit tests passed, and coverage exceeded the required
thresholds.

- Statement coverage: 93.40%
- Branch coverage: 83.00%
- Function coverage: 96.15%
- Line coverage: 93.56%

## 2026-12-28 — Feature 9: End-to-End Tests

### Decision 1 — API testing strategy

I chose live Fake Store API requests to test real application
behavior and gain experience with external API integration.
I accepted the dependency on network availability.

### Decision 2 — Test structure

I chose inline selectors because they are easier to understand
and maintain for a small application with limited user journeys.

### Decision 3 — Test organization

I chose four independent user journeys to improve test isolation,
simplify debugging and prevent tests from affecting each other.

### Implementation

- Tested adding products to the cart.
- Tested increasing and decreasing quantities.
- Tested product removal.
- Verified cart persistence across navigation and page reloads.
- Verified switching between light and dark themes.

### Testing and verification

- All 5 Playwright tests passed.
- Successfully tested the production build in headless Chromium.
- TypeScript, linting and formatting checks passed.

### AI assistance

Used AI to compare testing strategies, review selectors, troubleshoot test failures and interpret
verification results.
