import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-stability-debugging-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page title="provideStabilityDebugging()" version="v21">
      <div explanation>
        <p>
          Angular 21 added <code>provideStabilityDebugging()</code> to help diagnose
          <strong>app stabilization failures</strong>. When SSR or testing requires the app to become
          "stable" (no pending async operations), this utility logs exactly what is preventing
          stabilization.
        </p>
        <p>
          App stability is critical for <strong>server-side rendering</strong> (the server needs to
          know when the page is fully rendered) and <strong>testing</strong> (waiting for
          <code>fixture.whenStable()</code>). Previously, when stabilization hung, you had no
          visibility into why. This provider solves that.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Setup" subtitle="Add provideStabilityDebugging() to your app providers">
          <app-code-viewer label="app.config.ts" [code]="setupCode" />
        </app-demo-card>

        <app-demo-card title="Common Causes of Instability" subtitle="Things that prevent Angular from becoming stable">
          <div class="causes-grid">
            <div class="cause-card">
              <div class="cause-header">
                <mat-icon>http</mat-icon>
                <h3>Pending HTTP Requests</h3>
              </div>
              <p>Unresolved <code>HttpClient</code> calls or <code>httpResource()</code> fetches that never complete.</p>
              <app-code-viewer label="Example" [code]="httpCause" />
            </div>

            <div class="cause-card">
              <div class="cause-header">
                <mat-icon>timer</mat-icon>
                <h3>setInterval / setTimeout</h3>
              </div>
              <p>Recurring timers or long timeouts that keep the macrotask queue active.</p>
              <app-code-viewer label="Example" [code]="timerCause" />
            </div>

            <div class="cause-card">
              <div class="cause-header">
                <mat-icon>hourglass_empty</mat-icon>
                <h3>Unresolved Promises</h3>
              </div>
              <p>Promises in constructors or <code>OnInit</code> that never resolve.</p>
              <app-code-viewer label="Example" [code]="promiseCause" />
            </div>

            <div class="cause-card">
              <div class="cause-header">
                <mat-icon>sync</mat-icon>
                <h3>Open WebSocket / SSE</h3>
              </div>
              <p>Long-lived connections that keep Zone.js macrotask counts non-zero.</p>
              <app-code-viewer label="Example" [code]="websocketCause" />
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Sample Console Output" subtitle="What provideStabilityDebugging() logs when the app fails to stabilize">
          <div class="console-output" data-testid="console-output">
            <div class="console-header">
              <mat-icon>terminal</mat-icon>
              <span>Console</span>
            </div>
            <pre class="console-body">
<span class="warn">[Angular Stability Debugging]</span>
The application has not stabilized after 10 seconds.
Pending async operations:

  <span class="info">1. HttpClient request</span>
     GET /api/policies/active
     Started 10.2s ago
     Status: pending

  <span class="info">2. Macrotask: setInterval</span>
     Interval: 1000ms
     Source: PollingService.startPolling (polling.service.ts:42)
     Created 10.1s ago

  <span class="info">3. Macrotask: setTimeout</span>
     Delay: 30000ms
     Source: NotificationService.scheduleReminder (notification.service.ts:18)
     Created 10.0s ago

<span class="warn">Tip:</span> Use NgZone.runOutsideAngular() for timers that
should not affect stability. Cancel subscriptions in ngOnDestroy.</pre>
          </div>
        </app-demo-card>

        <app-demo-card title="Fixing Common Issues" subtitle="Patterns to resolve stabilization problems">
          <app-code-viewer label="Fix: Run timers outside Angular zone" [code]="fixTimerCode" />
          <app-code-viewer label="Fix: Cancel subscriptions on destroy" [code]="fixSubscriptionCode" />
          <app-code-viewer label="Fix: Use isPlatformBrowser for browser-only code" [code]="fixPlatformCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="provideStabilityDebugging() Setup" [code]="fullSourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>provideStabilityDebugging()</code> <strong>diagnoses stabilization failures</strong> by logging pending async operations</li>
          <li>Shows pending <strong>HTTP requests</strong>, <strong>timers</strong> (<code>setTimeout</code> / <code>setInterval</code>), and <strong>macrotasks</strong></li>
          <li>Essential for <strong>SSR debugging</strong> -- server rendering requires the app to become stable</li>
          <li>Useful for <strong>testing</strong> when <code>fixture.whenStable()</code> hangs</li>
          <li>Add to providers in <code>app.config.ts</code> during development; remove or guard for production</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .causes-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 8px;
    }
    @media (max-width: 768px) {
      .causes-grid {
        grid-template-columns: 1fr;
      }
    }
    .cause-card {
      padding: 16px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
    }
    .cause-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .cause-header mat-icon {
      color: var(--mat-sys-primary);
      font-size: 22px;
      width: 22px;
      height: 22px;
    }
    .cause-header h3 {
      margin: 0;
      font-size: 15px;
      font-weight: 500;
    }
    .cause-card > p {
      margin: 0 0 12px;
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
      line-height: 1.5;
    }
    .console-output {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      overflow: hidden;
      font-family: 'Fira Code', 'Cascadia Code', monospace;
    }
    .console-header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: #1e1e1e;
      color: #ccc;
      font-size: 13px;
    }
    .console-header mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }
    .console-body {
      margin: 0;
      padding: 16px;
      background: #1a1a2e;
      color: #e0e0e0;
      font-size: 13px;
      line-height: 1.6;
      overflow-x: auto;
      white-space: pre;
    }
    .console-body .warn {
      color: #f59e0b;
      font-weight: 600;
    }
    .console-body .info {
      color: #60a5fa;
    }
    code {
      background: var(--mat-sys-surface-container-high);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
  `,
})
export class StabilityDebuggingDemo {
  readonly setupCode = `// app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideStabilityDebugging } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideStabilityDebugging(),  // <-- add this
  ],
};

// Optionally, only enable in development:
import { isDevMode } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    ...(isDevMode() ? [provideStabilityDebugging()] : []),
  ],
};`;

  readonly httpCause = `// Pending HTTP request preventing stability
@Component({ ... })
export class PolicyListComponent {
  private http = inject(HttpClient);

  ngOnInit() {
    // If /api/policies hangs, the app never stabilizes
    this.http.get('/api/policies').subscribe(data => {
      this.policies = data;
    });
  }
}`;

  readonly timerCause = `// setInterval keeps the app unstable
@Component({ ... })
export class PollingService {
  constructor() {
    // This prevents stabilization forever!
    setInterval(() => {
      this.refreshData();
    }, 5000);
  }
}`;

  readonly promiseCause = `// Unresolved promise in constructor
@Component({ ... })
export class SlowComponent {
  constructor() {
    // If this promise never resolves, app won't stabilize
    this.data = fetch('/api/slow-endpoint')
      .then(res => res.json());
  }
}`;

  readonly websocketCause = `// Open WebSocket connection
@Component({ ... })
export class LiveFeedComponent {
  private ws = new WebSocket('wss://feed.example.com');

  constructor() {
    // Long-lived connection keeps Zone.js busy
    this.ws.onmessage = (event) => {
      this.messages.push(event.data);
    };
  }
}`;

  readonly fixTimerCode = `// FIX: Run timers outside Angular zone
import { inject, NgZone } from '@angular/core';

@Component({ ... })
export class PollingService {
  private ngZone = inject(NgZone);

  startPolling() {
    // Run outside Angular -- won't affect stability
    this.ngZone.runOutsideAngular(() => {
      this.intervalId = setInterval(() => {
        // Run back inside when you need change detection
        this.ngZone.run(() => this.refreshData());
      }, 5000);
    });
  }
}`;

  readonly fixSubscriptionCode = `// FIX: Cancel subscriptions on destroy
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({ ... })
export class PolicyListComponent {
  private destroyRef = inject(DestroyRef);
  private http = inject(HttpClient);

  ngOnInit() {
    this.http.get('/api/policies').pipe(
      takeUntilDestroyed(this.destroyRef)  // auto-cancel
    ).subscribe(data => {
      this.policies = data;
    });
  }
}`;

  readonly fixPlatformCode = `// FIX: Guard browser-only code for SSR
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';

@Component({ ... })
export class LiveFeedComponent {
  private platformId = inject(PLATFORM_ID);

  ngOnInit() {
    // Only open WebSocket in browser, not during SSR
    if (isPlatformBrowser(this.platformId)) {
      this.ws = new WebSocket('wss://feed.example.com');
    }
  }
}`;

  readonly fullSourceCode = `// provideStabilityDebugging() -- Angular 21

// 1. Add to app configuration
import { provideStabilityDebugging } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideStabilityDebugging(),  // enable debugging
  ],
};

// 2. When the app fails to stabilize, you'll see console output:
//
// [Angular Stability Debugging]
// The application has not stabilized after 10 seconds.
// Pending async operations:
//   1. HttpClient request - GET /api/policies
//   2. Macrotask: setInterval (1000ms)
//   3. Macrotask: setTimeout (30000ms)

// 3. Common patterns to fix stability issues:

// a) Use NgZone.runOutsideAngular() for polling
ngZone.runOutsideAngular(() => {
  setInterval(() => { ... }, 5000);
});

// b) Use takeUntilDestroyed() for subscriptions
http.get('/api/data').pipe(
  takeUntilDestroyed()
).subscribe();

// c) Guard browser APIs during SSR
if (isPlatformBrowser(platformId)) {
  new WebSocket('wss://...');
}`;
}
