import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Terjadi kesalahan yang tidak terduga.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="academy-canvas min-h-screen flex items-center justify-center p-4">
          <div className="nb-card-elevated max-w-lg w-full p-6 sm:p-8 space-y-4">
            <h1 className="font-academy text-2xl sm:text-3xl font-bold tracking-tight">
              Ada Gangguan Teknis
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              Maaf, aplikasi mengalami kendala saat memuat data. Silakan muat ulang halaman ini.
            </p>
            <div
              className="p-3.5 rounded-xl border-2 border-current text-xs font-mono-num break-words"
              style={{ backgroundColor: 'var(--err-bg)', color: 'var(--err-ink)' }}
            >
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="nb-btn px-5 py-3 font-bold text-sm"
              style={{
                backgroundColor: 'var(--accent-crimson)',
                color: 'var(--accent-crimson-ink)',
              }}
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
