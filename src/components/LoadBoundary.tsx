import { Component, type ReactNode } from 'react';

interface LoadBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

/** Contains a failed chunk download or a crashing child so the rest of the page keeps working. */
export class LoadBoundary extends Component<LoadBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
