import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-vitest-stable-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Vitest (Stable, Default)"
      version="v21"
      docsUrl="https://angular.dev/guide/testing"
    >
      <div explanation>
        <p>
          Angular 21 promoted <strong>Vitest from experimental to stable</strong> and made
          it the <strong>default test runner</strong>. The
          <code>&#64;angular/build:unit-test</code> builder is now the standard.
          <strong>Karma is officially deprecated.</strong>
        </p>
        <p>
          Vitest offers faster test execution, native ESM support, better watch mode, and
          simpler configuration. It is fully compatible with <code>TestBed</code> and
          existing Angular test patterns.
        </p>
        <p>
          <strong>Before (v20):</strong> Vitest was experimental via
          <code>&#64;angular/build:unit-test</code>. Karma was still the default.<br>
          <strong>After (v21):</strong> Vitest is stable and default. Karma is deprecated.
          <code>ng test</code> runs Vitest out of the box.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="This Project Uses Vitest"
          subtitle="Real configuration from this Angular 21 app"
        >
          <div class="config-grid">
            <div class="config-card">
              <div class="config-header">
                <mat-icon>settings</mat-icon>
                <strong>angular.json</strong>
              </div>
              <p>
                The test architect uses <code>&#64;angular/build:unit-test</code> —
                the stable Vitest-based builder.
              </p>
              <mat-chip-set>
                <mat-chip highlighted>&#64;angular/build:unit-test</mat-chip>
              </mat-chip-set>
            </div>

            <div class="config-card">
              <div class="config-header">
                <mat-icon>description</mat-icon>
                <strong>tsconfig.spec.json</strong>
              </div>
              <p>
                TypeScript config for tests includes <code>vitest/globals</code> types
                for global test functions.
              </p>
              <mat-chip-set>
                <mat-chip highlighted>vitest/globals</mat-chip>
              </mat-chip-set>
            </div>

            <div class="config-card">
              <div class="config-header">
                <mat-icon>inventory_2</mat-icon>
                <strong>package.json</strong>
              </div>
              <p>
                Dependencies include <code>vitest</code> and
                <code>&#64;analogjs/vitest-angular</code> for Angular integration.
              </p>
              <mat-chip-set>
                <mat-chip highlighted>vitest ^4.1.0</mat-chip>
              </mat-chip-set>
            </div>

            <div class="config-card">
              <div class="config-header">
                <mat-icon>terminal</mat-icon>
                <strong>Run Tests</strong>
              </div>
              <p>
                Just use <code>ng test</code> or <code>npm test</code> — Vitest runs
                automatically. No extra config needed.
              </p>
              <mat-chip-set>
                <mat-chip highlighted>ng test</mat-chip>
              </mat-chip-set>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card
          title="Vitest vs Karma"
          subtitle="Why Angular moved to Vitest"
        >
          <div class="comparison-table">
            <div class="table-header">
              <span></span>
              <span class="col-header old">Karma (deprecated)</span>
              <span class="col-header new">Vitest (default)</span>
            </div>
            @for (row of comparisonRows; track row.feature) {
              <div class="table-row">
                <span class="feature-name">{{ row.feature }}</span>
                <span class="old-value">{{ row.karma }}</span>
                <span class="new-value">{{ row.vitest }}</span>
              </div>
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="angular.json (test config)" [code]="angularJsonCode" />
        <app-code-viewer label="tsconfig.spec.json" [code]="tsconfigCode" />
        <app-code-viewer label="Sample Test" [code]="sampleTestCode" />
        <app-code-viewer label="package.json (dev dependencies)" [code]="packageJsonCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Vitest is now the default and stable</strong> test runner in Angular 21</li>
          <li>Replaces Karma completely — Karma is officially deprecated</li>
          <li>Uses the <code>&#64;angular/build:unit-test</code> builder</li>
          <li><strong>Faster execution</strong> with native ESM and Vite's transform pipeline</li>
          <li>Fully compatible with <code>TestBed</code> — existing tests work with minimal changes</li>
          <li>Simple migration: update <code>angular.json</code>, add Vitest deps, run <code>ng test</code></li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .config-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }
    .config-card {
      padding: 16px;
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface-container-low);
    }
    .config-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .config-header mat-icon {
      color: var(--mat-sys-primary);
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
    .config-card p {
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
      margin: 0 0 12px;
      line-height: 1.5;
    }
    .comparison-table {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      overflow: hidden;
    }
    .table-header, .table-row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      padding: 12px 16px;
    }
    .table-header {
      background: var(--mat-sys-surface-container-high);
      font-weight: 500;
      font-size: 14px;
    }
    .table-row {
      border-top: 1px solid var(--mat-sys-outline-variant);
      font-size: 14px;
    }
    .table-row:hover {
      background: var(--mat-sys-surface-container-low);
    }
    .feature-name {
      font-weight: 500;
    }
    .col-header.old {
      color: var(--mat-sys-error);
    }
    .col-header.new {
      color: #4caf50;
    }
    .old-value {
      color: var(--mat-sys-on-surface-variant);
    }
    .new-value {
      color: var(--mat-sys-on-surface);
      font-weight: 500;
    }
  `,
})
export class VitestStableDemo {
  readonly comparisonRows = [
    { feature: 'Status', karma: 'Deprecated', vitest: 'Stable (default)' },
    { feature: 'ESM Support', karma: 'Limited', vitest: 'Native ESM' },
    { feature: 'Speed', karma: 'Slower (browser)', vitest: 'Fast (Node/jsdom)' },
    { feature: 'Watch Mode', karma: 'Basic', vitest: 'Smart (HMR-based)' },
    { feature: 'Config', karma: 'karma.conf.js', vitest: 'angular.json only' },
    { feature: 'Browser', karma: 'Chrome required', vitest: 'jsdom (no browser)' },
    { feature: 'TestBed', karma: 'Supported', vitest: 'Fully supported' },
  ];

  readonly angularJsonCode = `// angular.json — test architect configuration
{
  "projects": {
    "learn-angular-21": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "tsConfig": "tsconfig.spec.json"
          }
        }
      }
    }
  }
}

// That's it! No karma.conf.js, no test.ts bootstrap file.
// Just point to tsconfig.spec.json and go.`;

  readonly tsconfigCode = `// tsconfig.spec.json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": [
      "vitest/globals"   // <-- Global describe(), it(), expect()
    ]
  },
  "include": [
    "src/**/*.d.ts",
    "src/**/*.spec.ts"
  ]
}`;

  readonly sampleTestCode = `// example.spec.ts — Angular 21 test with Vitest
import { TestBed } from '@angular/core/testing';
import { MyComponent } from './my-component';

describe('MyComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyComponent],  // Standalone component
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(MyComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the title', async () => {
    const fixture = TestBed.createComponent(MyComponent);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const title = el.querySelector('[data-testid="title"]');
    expect(title?.textContent).toContain('Hello');
  });
});

// Run with: ng test
// Or:       npm test
// Vitest handles everything — no Karma, no Chrome launcher.`;

  readonly packageJsonCode = `// package.json — devDependencies
{
  "devDependencies": {
    "@analogjs/vitest-angular": "^2.3.1",  // Angular + Vitest bridge
    "@angular/build": "^21.1.3",           // Includes unit-test builder
    "@angular/cli": "^21.1.3",
    "@angular/compiler-cli": "^21.1.0",
    "jsdom": "^29.0.1",                    // DOM environment for tests
    "typescript": "~5.9.2",
    "vitest": "^4.1.0"                     // Vitest test runner
  }
}

// No karma, no karma-chrome-launcher, no karma-coverage,
// no karma-jasmine — all gone!`;
}
