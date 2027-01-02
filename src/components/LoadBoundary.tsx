import { Component, type ReactNode } from 'react';

/**
 * Work to do before the next try, such as a new lazy() in place of a failed one.
 * It waits for the boundary. A view that loads again at once would fail again and again while offline.
 */
export const beforeNextTry = new Set<() => void>();

interface LoadBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
  /** After a failure, a new value that is not empty tries again. */
  retryKey?: unknown;
  onFail?: () => void;
}

/** Contains a failed chunk download or a crashing child so the rest of the page keeps working. */
export class LoadBoundary extends Component<LoadBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    beforeNextTry.forEach((run) => run());
    beforeNextTry.clear();
    this.props.onFail?.();
  }

  componentDidUpdate({ retryKey }: LoadBoundaryProps) {
    if (this.state.failed && this.props.retryKey && this.props.retryKey !== retryKey) this.setState({ failed: false });
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
