import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{
  children: ReactNode;
}> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error('Dashboard render failed', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main role="alert">
        <h1>Something went wrong</h1>

        <p>We couldn’t display the dashboard. Try opening it again.</p>

        <button className="primary" onClick={() => this.setState({ failed: false })}>
          Try again
        </button>
      </main>
    );
  }
}
