import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ErrorStateService {
  readonly latestError = signal<string | null>(null);

  setError(message: string): void {
    this.latestError.set(message);
  }

  clearError(): void {
    this.latestError.set(null);
  }
}
