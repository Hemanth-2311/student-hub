import React from 'react';
import { AlertTriangle, RotateCcw, Trash2 } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred while rendering.',
    };
  }

  componentDidCatch(): void {
    // Keep error details strictly local; never transmit telemetry.
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      localStorage.removeItem('eh_app_state_v1');
      localStorage.removeItem('eh_student_calcs_v1');
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-[100dvh] w-full flex items-center justify-center p-5 bg-[var(--eh-bg)] text-[var(--eh-text)]">
        <div className="w-full max-w-md rounded-3xl eh-surface border eh-border p-6 space-y-4 text-center">
          <div className="w-12 h-12 rounded-2xl eh-surface-2 flex items-center justify-center mx-auto text-amber-500">
            <AlertTriangle size={24} />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold tracking-tight">Something went wrong</h1>
            <p className="text-xs eh-muted leading-relaxed">
              Your study data is stored locally on this device. Try reloading first, or reset local data if a restored backup was damaged.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="flex-1 min-h-[42px] px-4 rounded-xl eh-accent-bg text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw size={15} /> Reload Hub
            </button>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              className="flex-1 min-h-[42px] px-4 rounded-xl eh-surface-2 border eh-border text-sm font-medium flex items-center justify-center gap-2 hover:text-red-500 cursor-pointer"
            >
              <Trash2 size={15} /> Reset &amp; Reload
            </button>
          </div>
        </div>
      </div>
    );
  }
}
