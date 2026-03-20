import { Component, signal, computed } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-zoneless-dev-preview-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Zoneless Change Detection (Dev Preview)"
      version="v19"
      docsUrl="https://angular.dev/guide/zoneless"
    >
      <div explanation>
        <p>
          Angular 19 introduced <code>provideZonelessChangeDetection()</code> as a
          <strong>developer preview</strong>. This removes the dependency on <code>Zone.js</code>
          and relies entirely on <strong>signals</strong> and explicit change detection
          to update the DOM.
        </p>
        <p>
          Components using signals get automatic view updates without Zone.js patching
          every async operation (setTimeout, Promises, XHR, etc.). This results in
          <strong>better performance</strong>, smaller bundles, and simpler mental models.
          This feature was promoted to the default in Angular 21.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="This App Runs Zoneless!"
          subtitle="The counter below updates using signals -- no Zone.js involved"
        >
          <div class="zoneless-badge">
            <mat-icon>bolt</mat-icon>
            <span>Zone.js: <strong>Not Loaded</strong></span>
          </div>

          <div class="counter-demo">
            <div class="counter-display" data-testid="counter-value">
              {{ counter() }}
            </div>
            <div class="counter-controls">
              <button mat-flat-button (click)="decrement()" data-testid="decrement">
                <mat-icon>remove</mat-icon>
              </button>
              <button mat-flat-button (click)="reset()" data-testid="reset">
                Reset
              </button>
              <button mat-flat-button (click)="increment()" data-testid="increment">
                <mat-icon>add</mat-icon>
              </button>
            </div>
            <p class="counter-info">
              Double: <strong data-testid="double-value">{{ double() }}</strong> |
              Parity: <strong data-testid="parity-value">{{ parity() }}</strong>
            </p>
          </div>
        </app-demo-card>

        <app-demo-card
          title="Async Update Test"
          subtitle="Signals update the view even after async operations -- no Zone.js needed"
        >
          <div class="async-demo">
            <p data-testid="async-message">{{ asyncMessage() }}</p>
            <button
              mat-stroked-button
              (click)="triggerAsyncUpdate()"
              [disabled]="asyncLoading()"
              data-testid="async-trigger"
            >
              <mat-icon>{{ asyncLoading() ? 'hourglass_empty' : 'schedule' }}</mat-icon>
              {{ asyncLoading() ? 'Waiting...' : 'Trigger Async Update' }}
            </button>
            <p class="hint">
              This uses <code>setTimeout</code> -- with Zone.js this would require patching.
              With signals, it just works.
            </p>
          </div>
        </app-demo-card>

        <app-demo-card title="App Configuration">
          <app-code-viewer label="app.config.ts (v19 style)" [code]="appConfigCode" />
          <app-code-viewer label="Angular 21 (zoneless by default)" [code]="v21ConfigCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Zoneless Setup" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>No Zone.js required</strong> -- remove it from polyfills entirely</li>
          <li>Signals drive change detection: writing to a signal schedules a view update</li>
          <li><strong>Better performance</strong> -- no Zone.js patching of async APIs</li>
          <li><code>provideZonelessChangeDetection()</code> in app config enables zoneless mode</li>
          <li>Became the <strong>default</strong> in Angular 21 -- new projects are zoneless out of the box</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .zoneless-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 8px;
      background: var(--mat-sys-tertiary-container);
      color: var(--mat-sys-on-tertiary-container);
      font-size: 14px;
      margin-bottom: 24px;
    }

    .counter-demo {
      text-align: center;
      padding: 24px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      margin-bottom: 16px;
    }

    .counter-display {
      font-size: 64px;
      font-weight: 300;
      color: var(--mat-sys-primary);
      margin-bottom: 16px;
      font-variant-numeric: tabular-nums;
    }

    .counter-controls {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-bottom: 16px;
    }

    .counter-info {
      color: var(--mat-sys-on-surface-variant);
      font-size: 16px;
    }

    .async-demo {
      padding: 16px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
    }

    .async-demo p:first-child {
      font-size: 18px;
      margin-top: 0;
    }

    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-bottom: 0;
    }
  `,
})
export class ZonelessDevPreviewDemo {
  readonly counter = signal(0);
  readonly double = computed(() => this.counter() * 2);
  readonly parity = computed(() => this.counter() % 2 === 0 ? 'Even' : 'Odd');

  readonly asyncMessage = signal('Click the button to trigger an async update.');
  readonly asyncLoading = signal(false);

  increment(): void {
    this.counter.update(c => c + 1);
  }

  decrement(): void {
    this.counter.update(c => c - 1);
  }

  reset(): void {
    this.counter.set(0);
  }

  triggerAsyncUpdate(): void {
    this.asyncLoading.set(true);
    this.asyncMessage.set('Waiting for async operation...');

    setTimeout(() => {
      this.asyncMessage.set(
        `Async update completed at ${new Date().toLocaleTimeString()}! Signal updated the view without Zone.js.`
      );
      this.asyncLoading.set(false);
    }, 1500);
  }

  readonly appConfigCode = `// app.config.ts (Angular 19 -- opt-in)
import { provideZonelessChangeDetection } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),  // <-- opt-in to zoneless
    provideRouter(routes),
    provideAnimationsAsync(),
  ],
};`;

  readonly v21ConfigCode = `// Angular 21 -- zoneless is the default!
// No extra provider needed. New projects are zoneless
// out of the box. Zone.js is not even included.

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync(),
    // zoneless is enabled by default -- no opt-in needed
  ],
};`;

  readonly sourceCode = `// Step 1: Remove Zone.js from polyfills (angular.json)
// Before: "polyfills": ["zone.js"]
// After:  "polyfills": []

// Step 2: Add provideZonelessChangeDetection() (v19 opt-in)
import {
  ApplicationConfig,
  provideZonelessChangeDetection
} from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideAnimationsAsync(),
  ],
};

// Step 3: Use signals for reactive state
@Component({
  template: \`
    <p>Count: {{ counter() }}</p>
    <button (click)="increment()">+1</button>
  \`,
})
export class MyComponent {
  readonly counter = signal(0);

  increment() {
    // Writing to a signal triggers change detection
    this.counter.update(c => c + 1);
  }
}

// Async operations work without Zone.js:
setTimeout(() => {
  this.counter.set(42);
  // View updates automatically because signal was written
}, 1000);`;
}
