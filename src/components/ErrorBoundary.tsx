import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BRAND_CONFIG } from '../data/siteData';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#3B071D] text-[#F7F1E8] flex items-center justify-center px-6 text-center">
          <div className="max-w-md space-y-6 border border-[#C5A46D]/35 p-9 sm:p-12 bg-[#282126]/60">
            <p className="text-xs tracking-[0.26em] uppercase text-[#C5A46D]">
              {BRAND_CONFIG.name}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#F7F1E8]">
              Something Unexpected Occurred
            </h1>
            <p className="text-sm text-[#E7DCCB]/85 leading-relaxed">
              We apologize for the interruption. Please reload the page or return to the
              homepage to continue exploring.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-[#C5A46D] text-[#282126] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D8BF91] transition-colors"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="px-6 py-3 border border-[#E7DCCB]/50 text-[#F7F1E8] text-xs font-medium tracking-[0.2em] uppercase hover:border-[#C5A46D] transition-colors"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

