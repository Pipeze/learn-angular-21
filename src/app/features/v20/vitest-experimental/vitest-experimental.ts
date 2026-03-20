import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-vitest-experimental-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Vitest (Experimental)"
      version="v20"
      docsUrl="https://angular.dev/guide/testing"
    >
      <div explanation>
        <p>
          Angular 20 introduced <strong>experimental Vitest support</strong> via the
          <code>&#64;angular/build:unit-test</code> builder. This replaced Karma as the
          recommended test runner. Vitest offers faster execution, native ESM support,
          and a significantly better developer experience.
        </p>
        <p>
          The builder handles Angular compilation transparently -- you write standard
          <code>TestBed</code> tests, and the Angular build pipeline takes care of
          template compilation, dependency injection, and all Angular-specific transforms
          before Vitest runs them.
        </p>
        <p>
          <strong>This very project uses Vitest!</strong> Run <code>npm test</code> to
          see it in action.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Configuration" subtitle="How to set up Vitest in an Angular project">
          <div class="step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h4>Update angular.json</h4>
              <p class="step-desc">Replace the Karma builder with the new unit-test builder.</p>
              <app-code-viewer label="angular.json — test target" [code]="angularJsonCode" />
            </div>
          </div>

          <div class="step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h4>Write tests as usual</h4>
              <p class="step-desc">Use TestBed, component harnesses, and all standard Angular testing APIs.</p>
              <app-code-viewer label="Sample test file" [code]="sampleTestCode" />
            </div>
          </div>

          <div class="step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h4>Run tests</h4>
              <p class="step-desc">Use the Angular CLI as usual -- it delegates to Vitest under the hood.</p>
              <app-code-viewer label="Terminal" [code]="runCommand" />
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Why Vitest?" subtitle="Benefits over Karma">
          <div class="benefits-grid">
            <div class="benefit">
              <mat-icon>speed</mat-icon>
              <div>
                <strong>Faster execution</strong>
                <p>Native ESM and smart module resolution. No browser overhead for unit tests.</p>
              </div>
            </div>
            <div class="benefit">
              <mat-icon>refresh</mat-icon>
              <div>
                <strong>Watch mode</strong>
                <p>Intelligent file watching re-runs only affected tests instantly.</p>
              </div>
            </div>
            <div class="benefit">
              <mat-icon>code</mat-icon>
              <div>
                <strong>Native ESM</strong>
                <p>First-class ES module support. No more CommonJS bundling workarounds.</p>
              </div>
            </div>
            <div class="benefit">
              <mat-icon>build</mat-icon>
              <div>
                <strong>Vite-powered</strong>
                <p>Uses the same build pipeline as the dev server for consistency.</p>
              </div>
            </div>
            <div class="benefit">
              <mat-icon>check_circle</mat-icon>
              <div>
                <strong>TestBed compatible</strong>
                <p>All existing Angular testing utilities work without changes.</p>
              </div>
            </div>
            <div class="benefit">
              <mat-icon>terminal</mat-icon>
              <div>
                <strong>Better DX</strong>
                <p>Clear error messages, inline snapshots, and a modern CLI interface.</p>
              </div>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Timeline" subtitle="From experimental to default">
          <div class="timeline">
            <div class="timeline-item">
              <mat-chip-set>
                <mat-chip>v20</mat-chip>
              </mat-chip-set>
              <div class="timeline-text">
                <strong>Experimental</strong> -- introduced as an opt-in alternative to Karma
              </div>
            </div>
            <div class="timeline-connector"></div>
            <div class="timeline-item">
              <mat-chip-set>
                <mat-chip highlighted>v21</mat-chip>
              </mat-chip-set>
              <div class="timeline-text">
                <strong>Stable &amp; Default</strong> -- became the default test runner for new projects
              </div>
            </div>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="angular.json — test configuration" [code]="fullConfigCode" />
        <app-code-viewer label="Sample spec file" [code]="fullTestCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>&#64;angular/build:unit-test</code> builder replaces Karma</li>
          <li>Vitest runs Angular tests with native ESM support -- no browser required for unit tests</li>
          <li>Faster execution, smarter watch mode, better error messages</li>
          <li>Fully compatible with <code>TestBed</code> and Angular testing utilities</li>
          <li>Became <strong>stable and the default</strong> in Angular 21</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .step {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
    }
    .step-number {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--mat-sys-primary);
      color: var(--mat-sys-on-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 14px;
    }
    .step-content {
      flex: 1;
      min-width: 0;
    }
    .step-content h4 {
      margin: 0 0 4px;
      font-size: 16px;
      font-weight: 500;
    }
    .step-desc {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      margin: 0 0 12px;
    }
    .benefits-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }
    .benefit {
      display: flex;
      gap: 12px;
      padding: 16px;
      border-radius: 12px;
      background: var(--mat-sys-surface-container);
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .benefit mat-icon {
      color: var(--mat-sys-primary);
      margin-top: 2px;
    }
    .benefit p {
      margin: 4px 0 0;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .timeline {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 8px 0;
    }
    .timeline-item {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .timeline-connector {
      flex: 1;
      height: 2px;
      background: var(--mat-sys-outline-variant);
      min-width: 40px;
    }
    .timeline-text {
      font-size: 14px;
    }
  `,
})
export class VitestExperimentalDemo {
  readonly angularJsonCode = `// angular.json — replace the test target
"test": {
  "builder": "@angular/build:unit-test",
  "options": {
    "tsConfig": "tsconfig.spec.json",
    "buildTarget": "my-app:build"
  }
}`;

  readonly sampleTestCode = `// app.spec.ts — standard Angular test
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});`;

  readonly runCommand = `# Run tests via Angular CLI
ng test

# Or via npm script
npm test

# Vitest runs under the hood with Angular compilation`;

  readonly fullConfigCode = `// angular.json — full test configuration
{
  "projects": {
    "my-app": {
      "architect": {
        "test": {
          "builder": "@angular/build:unit-test",
          "options": {
            "tsConfig": "tsconfig.spec.json",
            "buildTarget": "my-app:build"
          }
        }
      }
    }
  }
}

// tsconfig.spec.json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": ["vitest/globals"]
  },
  "include": [
    "src/**/*.spec.ts",
    "src/**/*.d.ts"
  ]
}`;

  readonly fullTestCode = `// linked-signal.spec.ts — real test from this project
import { TestBed } from '@angular/core/testing';
import { LinkedSignalDemo } from './linked-signal';

describe('LinkedSignalDemo', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(LinkedSignalDemo);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should reset shipping when country changes', () => {
    const fixture = TestBed.createComponent(LinkedSignalDemo);
    const comp = fixture.componentInstance;

    // Select a different shipping option
    comp.selectedShipping.set('Chronopost');
    expect(comp.selectedShipping()).toBe('Chronopost');

    // Change country — shipping resets
    comp.selectedCountry.set('USA');
    expect(comp.selectedShipping()).toBe('USPS');
  });
});`;
}
