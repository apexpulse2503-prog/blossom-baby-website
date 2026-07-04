import { Component, type ErrorInfo, type ReactNode } from 'react';
import type { ErrorReporter } from '../observability/errors';

type Props = {
  children: ReactNode;
  fallback: (input: { error: Error; reference: string; retry: () => void }) => ReactNode;
  reporter: ErrorReporter;
};

type State = {
  error: Error | null;
  reference: string;
};

export default class SystemErrorBoundary extends Component<Props, State> {
  state: State = { error: null, reference: '' };

  static getDerivedStateFromError(error: Error): State {
    return { error, reference: '' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    const reference = this.props.reporter.capture(error, {
      componentStack: info.componentStack,
      path: window.location.pathname,
    });
    this.setState({ reference });
  }

  retry = () => {
    this.setState({ error: null, reference: '' });
  };

  render() {
    if (this.state.error) {
      return this.props.fallback({
        error: this.state.error,
        reference: this.state.reference,
        retry: this.retry,
      });
    }
    return this.props.children;
  }
}
