import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

type ClaimStatus = 'submitted' | 'under_review' | 'approved' | 'denied' | 'closed';

@Component({
  selector: 'app-exhaustive-switch-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page title="Exhaustive @switch" version="v21">
      <div explanation>
        <p>
          Angular 21 added <code>&#64;default never;</code> to the <code>&#64;switch</code> block
          for <strong>compile-time exhaustiveness checking</strong>. If you forget to handle a case
          in a union type, the compiler will throw an error at build time rather than silently
          falling through.
        </p>
        <p>
          This is similar to TypeScript's <code>never</code> type exhaustiveness pattern, but now
          built directly into Angular's template syntax. It is invaluable for ensuring that all
          states of a discriminated union are properly rendered.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Claim Status Display" subtitle="Switch between statuses to see exhaustive @switch in action">
          <div class="controls">
            @for (status of allStatuses; track status) {
              <button
                mat-stroked-button
                (click)="currentStatus.set(status)"
                [class.active]="currentStatus() === status"
                [attr.data-testid]="'status-' + status"
              >
                {{ status }}
              </button>
            }
          </div>

          <div class="status-display" data-testid="status-display">
            @switch (currentStatus()) {
              @case ('submitted') {
                <div class="status-card submitted">
                  <mat-icon>send</mat-icon>
                  <div>
                    <h3>Submitted</h3>
                    <p>Your claim has been submitted and is awaiting initial review.</p>
                  </div>
                </div>
              }
              @case ('under_review') {
                <div class="status-card under-review">
                  <mat-icon>pending</mat-icon>
                  <div>
                    <h3>Under Review</h3>
                    <p>An adjuster is currently reviewing your claim details.</p>
                  </div>
                </div>
              }
              @case ('approved') {
                <div class="status-card approved">
                  <mat-icon>check_circle</mat-icon>
                  <div>
                    <h3>Approved</h3>
                    <p>Your claim has been approved. Payment will be processed shortly.</p>
                  </div>
                </div>
              }
              @case ('denied') {
                <div class="status-card denied">
                  <mat-icon>cancel</mat-icon>
                  <div>
                    <h3>Denied</h3>
                    <p>Your claim has been denied. You may file an appeal within 30 days.</p>
                  </div>
                </div>
              }
              @case ('closed') {
                <div class="status-card closed">
                  <mat-icon>archive</mat-icon>
                  <div>
                    <h3>Closed</h3>
                    <p>This claim has been closed and archived.</p>
                  </div>
                </div>
              }
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Compiler Error Example" subtitle="What happens when you miss a case with @default never">
          <app-code-viewer label="Missing Case - Compiler Error" [code]="missingCaseError" />
          <div class="error-message" data-testid="error-example">
            <mat-icon>error</mat-icon>
            <div>
              <p class="error-title">Compile-time error:</p>
              <code>Type 'denied' is not assignable to type 'never'.</code>
              <p class="error-explanation">
                The compiler catches that <code>'denied'</code> is not handled. Without
                <code>&#64;default never;</code>, this would silently render nothing.
              </p>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Correct Usage" subtitle="All cases handled, @default never is satisfied">
          <app-code-viewer label="All Cases Handled" [code]="correctUsage" />
          <div class="success-message">
            <mat-icon>check_circle</mat-icon>
            <p>All union members are handled. <code>&#64;default never;</code> confirms exhaustiveness at compile time.</p>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="@default never Syntax" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>&#64;default never;</code> enables <strong>compile-time exhaustiveness</strong> checking in <code>&#64;switch</code> blocks</li>
          <li>If any case in a union type is not handled, the compiler produces an error</li>
          <li>Catches bugs at <strong>build time</strong> instead of runtime</li>
          <li>Works with string literal unions, number literal unions, and enum types</li>
          <li>Ensures all states are rendered -- no silent missing cases</li>
          <li>Analogous to TypeScript's <code>const _exhaustive: never = value;</code> pattern</li>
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
    .controls button.active {
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
    }
    .status-display {
      margin-bottom: 8px;
    }
    .status-card {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: 20px;
      border-radius: 12px;
      border-left: 4px solid;
      background: var(--mat-sys-surface-container-low);
    }
    .status-card mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      margin-top: 2px;
    }
    .status-card h3 {
      margin: 0 0 4px;
      font-size: 18px;
      font-weight: 500;
    }
    .status-card p {
      margin: 0;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .submitted { border-left-color: #3b82f6; }
    .submitted mat-icon { color: #3b82f6; }
    .under-review { border-left-color: #f59e0b; }
    .under-review mat-icon { color: #f59e0b; }
    .approved { border-left-color: #22c55e; }
    .approved mat-icon { color: #22c55e; }
    .denied { border-left-color: #ef4444; }
    .denied mat-icon { color: #ef4444; }
    .closed { border-left-color: #6b7280; }
    .closed mat-icon { color: #6b7280; }
    .error-message {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      border: 1px solid var(--mat-sys-error);
      border-radius: 12px;
      background: var(--mat-sys-error-container);
      color: var(--mat-sys-on-error-container);
    }
    .error-message mat-icon {
      color: var(--mat-sys-error);
      margin-top: 2px;
    }
    .error-title {
      margin: 0 0 4px;
      font-weight: 500;
    }
    .error-explanation {
      margin: 8px 0 0;
      font-size: 13px;
    }
    .success-message {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border: 1px solid #22c55e;
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
    }
    .success-message mat-icon {
      color: #22c55e;
    }
    .success-message p {
      margin: 0;
      font-size: 14px;
    }
    code {
      background: var(--mat-sys-surface-container-high);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
  `,
})
export class ExhaustiveSwitchDemo {
  readonly allStatuses: ClaimStatus[] = [
    'submitted', 'under_review', 'approved', 'denied', 'closed',
  ];

  readonly currentStatus = signal<ClaimStatus>('submitted');

  readonly missingCaseError = `// MISSING a case -- compiler error with @default never!

type ClaimStatus = 'submitted' | 'under_review' | 'approved' | 'denied' | 'closed';

@switch (status()) {
  @case ('submitted') { <p>Submitted</p> }
  @case ('under_review') { <p>Under Review</p> }
  @case ('approved') { <p>Approved</p> }
  // 'denied' and 'closed' are NOT handled!
  @default never;
}

// ERROR: Type 'denied' is not assignable to type 'never'.
//        Type 'closed' is not assignable to type 'never'.`;

  readonly correctUsage = `// ALL cases handled -- @default never is satisfied

type ClaimStatus = 'submitted' | 'under_review' | 'approved' | 'denied' | 'closed';

@switch (status()) {
  @case ('submitted') { <p>Submitted</p> }
  @case ('under_review') { <p>Under Review</p> }
  @case ('approved') { <p>Approved</p> }
  @case ('denied') { <p>Denied</p> }
  @case ('closed') { <p>Closed</p> }
  @default never;
}

// Compiles successfully -- all members of the union are covered.`;

  readonly sourceCode = `// The @default never syntax in @switch blocks

// Define a union type
type Status = 'pending' | 'active' | 'inactive' | 'archived';

// Component
readonly status = signal<Status>('pending');

// Template with exhaustive switch
@switch (status()) {
  @case ('pending') {
    <mat-icon>hourglass_empty</mat-icon> Pending
  }
  @case ('active') {
    <mat-icon>check_circle</mat-icon> Active
  }
  @case ('inactive') {
    <mat-icon>pause_circle</mat-icon> Inactive
  }
  @case ('archived') {
    <mat-icon>archive</mat-icon> Archived
  }
  @default never;   // <-- compile-time exhaustiveness check
}

// If you later add 'suspended' to the Status type but forget
// to add a @case for it, the compiler will immediately tell you:
//   "Type 'suspended' is not assignable to type 'never'."`;
}
