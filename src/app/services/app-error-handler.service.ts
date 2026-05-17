import { ErrorHandler, Injectable, inject } from '@angular/core';
import { ErrorStateService } from './error-state.service';
import { environment } from '../../environments/environment';

@Injectable()
export class AppErrorHandlerService implements ErrorHandler {
  private readonly errorState = inject(ErrorStateService);

  handleError(error: unknown): void {
    const normalized = this.normalizeError(error);
    this.errorState.setError(normalized.userMessage);

    if (environment.production) {
      console.error('[app-error]', normalized.logMessage);
      return;
    }

    console.error('[app-error]', normalized.logMessage, normalized.originalError);
  }

  private normalizeError(error: unknown): {
    userMessage: string;
    logMessage: string;
    originalError: unknown;
  } {
    if (error instanceof Error) {
      return {
        userMessage: 'Something went wrong. Please try again.',
        logMessage: error.message,
        originalError: error,
      };
    }

    if (typeof error === 'string' && error.trim().length > 0) {
      return {
        userMessage: 'Something went wrong. Please try again.',
        logMessage: error,
        originalError: error,
      };
    }

    return {
      userMessage: 'Unexpected application error. Please refresh and try again.',
      logMessage: 'Unknown runtime error type',
      originalError: error,
    };
  }
}
