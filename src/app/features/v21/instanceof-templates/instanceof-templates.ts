import { Component, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

class ValidationError extends Error {
  constructor(
    message: string,
    public readonly field: string,
    public readonly rule: string,
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

class NetworkTimeoutError extends Error {
  constructor(
    message: string,
    public readonly url: string,
    public readonly timeoutMs: number,
  ) {
    super(message);
    this.name = 'NetworkTimeoutError';
  }
}

@Component({
  selector: 'app-instanceof-templates-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule,
  ],
  template: `
    <app-feature-page title="instanceof in Templates" version="v21">
      <div explanation>
        <p>
          Angular 21 allows the <code>instanceof</code> operator directly in template expressions.
          You can check types at runtime in templates without helper methods, e.g.,
          <code>&#64;if (error instanceof HttpErrorResponse)</code>.
        </p>
        <p>
          This is especially useful for <strong>polymorphic rendering</strong> -- showing different
          UI based on the runtime type of an object. Previously, you needed component methods like
          <code>isHttpError(e: Error): boolean</code> which lost type narrowing in the template.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Error Type Display" subtitle="Click buttons to trigger different error types, then see instanceof-driven rendering">
          <div class="controls">
            <button mat-flat-button color="primary" (click)="triggerHttpError()" data-testid="trigger-http">
              <mat-icon>cloud_off</mat-icon> HTTP 404 Error
            </button>
            <button mat-flat-button color="primary" (click)="triggerTypeError()" data-testid="trigger-type">
              <mat-icon>bug_report</mat-icon> TypeError
            </button>
            <button mat-flat-button color="primary" (click)="triggerValidationError()" data-testid="trigger-validation">
              <mat-icon>rule</mat-icon> Validation Error
            </button>
            <button mat-flat-button color="primary" (click)="triggerTimeoutError()" data-testid="trigger-timeout">
              <mat-icon>timer_off</mat-icon> Timeout Error
            </button>
            <button mat-stroked-button (click)="clearError()" data-testid="clear-error">
              <mat-icon>clear</mat-icon> Clear
            </button>
          </div>

          @if (currentError(); as error) {
            <div class="error-display">
              @if (error instanceof HttpErrorResponse) {
                <div class="error-card http-error" data-testid="http-error-card">
                  <div class="error-header">
                    <mat-icon>cloud_off</mat-icon>
                    <h3>HTTP Error</h3>
                  </div>
                  <div class="error-body">
                    <p><strong>Status:</strong> {{ error.status }} {{ error.statusText }}</p>
                    <p><strong>URL:</strong> {{ error.url }}</p>
                    <p><strong>Message:</strong> {{ error.message }}</p>
                  </div>
                  <p class="error-hint">Detected via: <code>error instanceof HttpErrorResponse</code></p>
                </div>
              } @else if (error instanceof ValidationError) {
                <div class="error-card validation-error" data-testid="validation-error-card">
                  <div class="error-header">
                    <mat-icon>rule</mat-icon>
                    <h3>Validation Error</h3>
                  </div>
                  <div class="error-body">
                    <p><strong>Field:</strong> {{ error.field }}</p>
                    <p><strong>Rule:</strong> {{ error.rule }}</p>
                    <p><strong>Message:</strong> {{ error.message }}</p>
                  </div>
                  <p class="error-hint">Detected via: <code>error instanceof ValidationError</code></p>
                </div>
              } @else if (error instanceof NetworkTimeoutError) {
                <div class="error-card timeout-error" data-testid="timeout-error-card">
                  <div class="error-header">
                    <mat-icon>timer_off</mat-icon>
                    <h3>Network Timeout</h3>
                  </div>
                  <div class="error-body">
                    <p><strong>URL:</strong> {{ error.url }}</p>
                    <p><strong>Timeout:</strong> {{ error.timeoutMs }}ms</p>
                    <p><strong>Message:</strong> {{ error.message }}</p>
                  </div>
                  <p class="error-hint">Detected via: <code>error instanceof NetworkTimeoutError</code></p>
                </div>
              } @else if (error instanceof TypeError) {
                <div class="error-card type-error" data-testid="type-error-card">
                  <div class="error-header">
                    <mat-icon>bug_report</mat-icon>
                    <h3>TypeError</h3>
                  </div>
                  <div class="error-body">
                    <p><strong>Name:</strong> {{ error.name }}</p>
                    <p><strong>Message:</strong> {{ error.message }}</p>
                  </div>
                  <p class="error-hint">Detected via: <code>error instanceof TypeError</code></p>
                </div>
              } @else {
                <div class="error-card generic-error">
                  <div class="error-header">
                    <mat-icon>error</mat-icon>
                    <h3>Unknown Error</h3>
                  </div>
                  <div class="error-body">
                    <p>{{ error.message }}</p>
                  </div>
                </div>
              }
            </div>
          } @else {
            <div class="no-error" data-testid="no-error">
              <mat-icon>check_circle</mat-icon>
              <p>No errors. Click a button above to trigger one.</p>
            </div>
          }
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="instanceof in Templates" [code]="sourceCode" />
        <app-code-viewer label="Custom Error Classes" [code]="errorClassSource" />
      </div>

      <div takeaways>
        <ul>
          <li><code>instanceof</code> works directly in Angular template expressions</li>
          <li>Enables <strong>runtime type checking</strong> in templates without helper methods</li>
          <li>Works with <code>&#64;if</code> / <code>&#64;else if</code> for polymorphic rendering</li>
          <li>Great for rendering different UI based on error types, event types, or any class hierarchy</li>
          <li>The class must be accessible from the component (imported or defined in scope)</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .controls {
      display: flex;
      gap: 8px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .error-display {
      margin-top: 8px;
    }
    .error-card {
      padding: 20px;
      border-radius: 12px;
      border-left: 4px solid;
      background: var(--mat-sys-surface-container-low);
    }
    .http-error { border-left-color: var(--mat-sys-error); }
    .validation-error { border-left-color: #f59e0b; }
    .timeout-error { border-left-color: #8b5cf6; }
    .type-error { border-left-color: #ef4444; }
    .generic-error { border-left-color: var(--mat-sys-outline); }
    .error-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }
    .error-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 500;
    }
    .error-body p {
      margin: 4px 0;
      font-size: 14px;
    }
    .error-hint {
      margin: 12px 0 0;
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
      font-style: italic;
    }
    .no-error {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px;
      border: 1px dashed var(--mat-sys-outline-variant);
      border-radius: 12px;
      color: var(--mat-sys-on-surface-variant);
    }
    .no-error mat-icon {
      color: #22c55e;
      font-size: 32px;
      width: 32px;
      height: 32px;
    }
    .no-error p {
      margin: 0;
      font-size: 15px;
    }
    code {
      background: var(--mat-sys-surface-container-high);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
  `,
})
export class InstanceofTemplatesDemo {
  // Expose classes to the template for instanceof checks
  protected readonly HttpErrorResponse = HttpErrorResponse;
  protected readonly ValidationError = ValidationError;
  protected readonly NetworkTimeoutError = NetworkTimeoutError;
  protected readonly TypeError = TypeError;

  readonly currentError = signal<Error | null>(null);

  triggerHttpError(): void {
    this.currentError.set(
      new HttpErrorResponse({
        status: 404,
        statusText: 'Not Found',
        url: '/api/policies/12345',
      })
    );
  }

  triggerTypeError(): void {
    this.currentError.set(
      new TypeError('Cannot read properties of undefined (reading \'policyNumber\')')
    );
  }

  triggerValidationError(): void {
    this.currentError.set(
      new ValidationError(
        'Email format is invalid',
        'email',
        'pattern: /^[^@]+@[^@]+\\.[^@]+$/',
      )
    );
  }

  triggerTimeoutError(): void {
    this.currentError.set(
      new NetworkTimeoutError(
        'Request to /api/claims timed out',
        '/api/claims',
        30000,
      )
    );
  }

  clearError(): void {
    this.currentError.set(null);
  }

  readonly sourceCode = `// In the template -- instanceof directly in expressions!

@if (currentError(); as error) {

  @if (error instanceof HttpErrorResponse) {
    <div class="http-error">
      <p>Status: {{ error.status }} {{ error.statusText }}</p>
      <p>URL: {{ error.url }}</p>
    </div>

  } @else if (error instanceof ValidationError) {
    <div class="validation-error">
      <p>Field: {{ error.field }}</p>
      <p>Rule: {{ error.rule }}</p>
    </div>

  } @else if (error instanceof TypeError) {
    <div class="type-error">
      <p>{{ error.message }}</p>
    </div>
  }
}

// The component must expose the class references:
protected readonly HttpErrorResponse = HttpErrorResponse;
protected readonly ValidationError = ValidationError;`;

  readonly errorClassSource = `// Custom error classes for domain-specific errors

class ValidationError extends Error {
  constructor(
    message: string,
    public readonly field: string,
    public readonly rule: string,
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

class NetworkTimeoutError extends Error {
  constructor(
    message: string,
    public readonly url: string,
    public readonly timeoutMs: number,
  ) {
    super(message);
    this.name = 'NetworkTimeoutError';
  }
}`;
}
