import { Component } from '@angular/core';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-enable-profiling-demo',
  imports: [FeaturePage, CodeViewer, DemoCard],
  template: `
    <app-feature-page
      title="enableProfiling()"
      version="v20"
      docsUrl="https://angular.dev/api/core/enableProfiling"
    >
      <div explanation>
        <p>
          Angular 20 introduced <code>enableProfiling()</code> to integrate with the Chrome DevTools
          Performance panel. When enabled, Angular emits
          <a href="https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/User_timing"
            target="_blank" rel="noopener">User Timing marks</a>
          for change detection cycles, component creation, and other framework operations.
          This helps identify performance bottlenecks.
        </p>
        <p>
          <strong>Before (v19):</strong> Profiling Angular apps required Angular DevTools extension
          or manual <code>performance.mark()</code> instrumentation.<br>
          <strong>After (v20):</strong> A single call to <code>enableProfiling()</code> gives you
          detailed timing data directly in Chrome's Performance tab.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Setup"
          subtitle="How to enable profiling in your application"
        >
          <app-code-viewer label="main.ts" [code]="mainTsCode" />
          <app-code-viewer label="Alternative: provider-based" [code]="providerCode" />
        </app-demo-card>

        <app-demo-card
          title="What You See in DevTools"
          subtitle="User Timing marks emitted by Angular"
        >
          <div class="timing-list">
            <div class="timing-item">
              <span class="timing-label">Angular: Change Detection</span>
              <span class="timing-desc">Marks the start and end of each CD cycle</span>
            </div>
            <div class="timing-item">
              <span class="timing-label">Angular: Component Create (AppComponent)</span>
              <span class="timing-desc">Time to instantiate and initialize each component</span>
            </div>
            <div class="timing-item">
              <span class="timing-label">Angular: Template Update (MyComponent)</span>
              <span class="timing-desc">Time spent updating the template/view of a component</span>
            </div>
            <div class="timing-item">
              <span class="timing-label">Angular: Signal Read</span>
              <span class="timing-desc">Tracks signal reads during change detection</span>
            </div>
            <div class="timing-item">
              <span class="timing-label">Angular: Effect Execution</span>
              <span class="timing-desc">Time spent running effect callbacks</span>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card
          title="How to Use"
          subtitle="Step-by-step guide to profiling your Angular app"
        >
          <ol class="steps">
            <li>Add <code>enableProfiling()</code> to your <code>main.ts</code> or providers</li>
            <li>Open Chrome DevTools and go to the <strong>Performance</strong> tab</li>
            <li>Click the <strong>Record</strong> button (or press Ctrl+E)</li>
            <li>Interact with your application</li>
            <li>Stop the recording</li>
            <li>Look for the <strong>"Timings"</strong> lane — Angular marks appear there</li>
            <li>Click on any Angular mark to see its duration and details</li>
          </ol>
          <app-code-viewer label="Conditional profiling" [code]="conditionalCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="enableProfiling() setup" [code]="fullSourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>enableProfiling()</code> integrates Angular with Chrome DevTools Performance panel</li>
          <li>Emits User Timing marks for change detection cycles, component creation, template updates, and more</li>
          <li>Call <code>enableProfiling()</code> in <code>main.ts</code> before bootstrapping, or add it as a provider</li>
          <li>Zero overhead when disabled — no performance cost in production</li>
          <li>Great for identifying slow components, excessive change detection, and performance bottlenecks</li>
          <li>Use conditional enabling (e.g., via query param or environment flag) for on-demand profiling</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .timing-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .timing-item {
      display: flex;
      flex-direction: column;
      padding: 12px 16px;
      border-radius: 8px;
      background-color: var(--mat-sys-surface-container);
      border-left: 4px solid var(--mat-sys-primary);
    }
    .timing-label {
      font-weight: 500;
      font-family: monospace;
      font-size: 14px;
      color: var(--mat-sys-primary);
      margin-bottom: 4px;
    }
    .timing-desc {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
    }
    .steps {
      padding-left: 20px;
      margin-bottom: 16px;
    }
    .steps li {
      margin-bottom: 8px;
      line-height: 1.5;
    }
    .steps code {
      font-size: 13px;
    }
  `,
})
export class EnableProfilingDemo {
  readonly mainTsCode = `// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { enableProfiling } from '@angular/core';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';

// Enable profiling BEFORE bootstrapping
enableProfiling();

bootstrapApplication(AppComponent, appConfig);`;

  readonly providerCode = `// Alternatively, use as a provider in app.config.ts
import { enableProfiling } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    enableProfiling(),
    // ... other providers
  ],
};`;

  readonly conditionalCode = `// Enable profiling only in development or on demand
import { enableProfiling } from '@angular/core';
import { isDevMode } from '@angular/core';

// Option 1: Dev mode only
if (isDevMode()) {
  enableProfiling();
}

// Option 2: URL query parameter
if (new URLSearchParams(location.search).has('profile')) {
  enableProfiling();
}

// Then open: http://localhost:4200?profile`;

  readonly fullSourceCode = `// main.ts — Production-ready setup
import { bootstrapApplication } from '@angular/platform-browser';
import { enableProfiling, isDevMode } from '@angular/core';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';

// Enable profiling conditionally
if (isDevMode() || new URLSearchParams(location.search).has('profile')) {
  enableProfiling();
}

bootstrapApplication(AppComponent, appConfig);

// What gets emitted to the Performance timeline:
//
// Angular: Change Detection          — marks each CD cycle
// Angular: Component Create (Name)   — component instantiation
// Angular: Template Update (Name)    — template re-rendering
// Angular: Signal Read               — signal value reads in CD
// Angular: Effect Execution           — running effect() callbacks
//
// These appear in the "Timings" row in Chrome DevTools
// Performance tab, making it easy to identify bottlenecks.`;
}
