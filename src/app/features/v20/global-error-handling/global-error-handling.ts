import { Component, signal } from '@angular/core';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-global-error-handling-demo',
  imports: [FeaturePage, CodeViewer, DemoCard, MatButtonModule, MatIconModule],
  template: `
    <app-feature-page
      title="Global Error Handling"
      version="v20"
      docsUrl="https://angular.dev/api/core/provideBrowserGlobalErrorListeners"
    >
      <div explanation>
        <p>
          Angular 20 added <code>provideBrowserGlobalErrorListeners()</code> which catches
          unhandled errors and promise rejections at the browser level and routes them through
          Angular's <code>ErrorHandler</code>. This replaces manual
          <code>window.onerror</code> / <code>window.onunhandledrejection</code> setup.
        </p>
        <p>
          <strong>Before (v19):</strong> You had to manually set up
          <code>window.addEventListener('error', ...)</code> and
          <code>window.addEventListener('unhandledrejection', ...)</code> to catch global errors.<br>
          <strong>After (v20):</strong> A single provider handles everything and routes errors
          through Angular's existing <code>ErrorHandler</code> service.
        </p>
        <p>
          <strong>This app already uses it!</strong> Check <code>app.config.ts</code> —
          <code>provideBrowserGlobalErrorListeners()</code> is configured in the providers array.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Configuration"
          subtitle="How this app configures global error handling"
        >
          <app-code-viewer label="app.config.ts (this app)" [code]="appConfigCode" />
        </app-demo-card>

        <app-demo-card
          title="Error Triggers"
          subtitle="Click the buttons to trigger errors — check the browser console"
        >
          <div class="button-row">
            <button
              mat-raised-button
              color="warn"
              (click)="triggerSyncError()"
              data-testid="trigger-sync-error"
            >
              <mat-icon>error</mat-icon>
              Throw Sync Error
            </button>

            <button
              mat-raised-button
              color="warn"
              (click)="triggerPromiseRejection()"
              data-testid="trigger-promise-rejection"
            >
              <mat-icon>warning</mat-icon>
              Unhandled Promise Rejection
            </button>
          </div>

          <p class="hint">
            Open your browser's DevTools console to see the errors routed through Angular's
            ErrorHandler. The errors will appear as Angular-handled errors, not raw browser errors.
          </p>

          @if (lastError()) {
            <div class="error-display" data-testid="error-display">
              <strong>Last triggered:</strong> {{ lastError() }}
            </div>
          }
        </app-demo-card>

        <app-demo-card
          title="Custom ErrorHandler"
          subtitle="You can extend ErrorHandler to log, report, or display errors"
        >
          <app-code-viewer label="Custom ErrorHandler" [code]="customHandlerCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Provider setup" [code]="providerCode" />
        <app-code-viewer label="What it replaces" [code]="replacesCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>provideBrowserGlobalErrorListeners()</code> catches unhandled errors and promise rejections globally</li>
          <li>Routes all errors through Angular's <code>ErrorHandler</code> service</li>
          <li>Replaces manual <code>window.onerror</code> and <code>window.onunhandledrejection</code> setup</li>
          <li>Added to new projects by default in Angular 20</li>
          <li>Works with custom <code>ErrorHandler</code> implementations for logging and reporting</li>
          <li>Single line of configuration in the providers array</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .button-row {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    .hint {
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
      font-style: italic;
    }
    .error-display {
      margin-top: 12px;
      padding: 12px 16px;
      border-radius: 8px;
      background-color: var(--mat-sys-error-container);
      color: var(--mat-sys-on-error-container);
      font-size: 14px;
    }
  `,
})
export class GlobalErrorHandlingDemo {
  readonly lastError = signal<string>('');

  readonly appConfigCode = `// app.config.ts — already configured in this app!
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), // 👈 one line!
    provideRouter(routes, withComponentInputBinding()),
    provideAnimationsAsync(),
    provideHttpClient(),
  ],
};`;

  readonly providerCode = `import { provideBrowserGlobalErrorListeners } from '@angular/core';

// In your app.config.ts providers array:
providers: [
  provideBrowserGlobalErrorListeners(),
  // ... other providers
]

// That's it! Angular now listens for:
// - window 'error' events (unhandled sync errors)
// - window 'unhandledrejection' events (unhandled promise rejections)
// And routes them through ErrorHandler.handleError()`;

  readonly replacesCode = `// BEFORE (v19) — manual setup needed:
window.addEventListener('error', (event) => {
  const errorHandler = inject(ErrorHandler);
  errorHandler.handleError(event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  const errorHandler = inject(ErrorHandler);
  errorHandler.handleError(event.reason);
});

// AFTER (v20) — one provider handles it all:
providers: [
  provideBrowserGlobalErrorListeners(),
]`;

  readonly customHandlerCode = `// You can provide a custom ErrorHandler to control behavior
import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorReporter extends ErrorHandler {
  override handleError(error: unknown): void {
    // Log to console (default behavior)
    super.handleError(error);

    // Send to error reporting service
    this.reportToService(error);

    // Show user-friendly notification
    this.showErrorToast(error);
  }

  private reportToService(error: unknown) {
    // Send to Sentry, DataDog, etc.
  }

  private showErrorToast(error: unknown) {
    // Display a snackbar or notification
  }
}

// Register in providers:
providers: [
  provideBrowserGlobalErrorListeners(),
  { provide: ErrorHandler, useClass: GlobalErrorReporter },
]`;

  triggerSyncError(): void {
    this.lastError.set('Sync error thrown via setTimeout at ' + new Date().toLocaleTimeString());
    setTimeout(() => {
      throw new Error('Demo: Unhandled sync error caught by provideBrowserGlobalErrorListeners()');
    });
  }

  triggerPromiseRejection(): void {
    this.lastError.set('Promise rejection triggered at ' + new Date().toLocaleTimeString());
    Promise.reject(new Error('Demo: Unhandled promise rejection caught by provideBrowserGlobalErrorListeners()'));
  }
}
