import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-standalone-default-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatDividerModule,
  ],
  template: `
    <app-feature-page
      title="Standalone by Default"
      version="v19"
      docsUrl="https://angular.dev/guide/components"
    >
      <div explanation>
        <p>
          In Angular 19, <code>standalone: true</code> is now the <strong>default</strong>
          for components, directives, and pipes. You no longer need to declare it explicitly.
          The <code>standalone: false</code> option exists for backward compatibility with
          NgModule-based code.
        </p>
        <p>
          This is a small but impactful change that reduces boilerplate and aligns with Angular's
          direction of making standalone the standard authoring format.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Before vs. After" subtitle="Compare Angular 18 and 19 component decorators">
          <div class="comparison">
            <div class="comparison-column">
              <h3 class="column-header">
                <mat-icon class="old-icon">history</mat-icon>
                Angular 18 (explicit)
              </h3>
              <app-code-viewer label="v18 — Standalone Required" [code]="v18Code" />
            </div>

            <mat-divider [vertical]="true" class="vertical-divider" />

            <div class="comparison-column">
              <h3 class="column-header">
                <mat-icon class="new-icon">auto_awesome</mat-icon>
                Angular 19 (default)
              </h3>
              <app-code-viewer label="v19 — Standalone Omitted" [code]="v19Code" />
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="This Component Is Proof" subtitle="No standalone: true in the decorator">
          <p class="proof-text">
            This very component — <code>StandaloneDefaultDemo</code> — works without
            <code>standalone: true</code> in its <code>&#64;Component</code> decorator.
            Angular 19 treats it as standalone by default.
          </p>
          <div class="proof-badge">
            <mat-icon>check_circle</mat-icon>
            <span>Rendering successfully without explicit <code>standalone: true</code></span>
          </div>
        </app-demo-card>

        <app-demo-card title="NgModule Compatibility" subtitle="Opting out with standalone: false">
          <app-code-viewer label="Opt-out for NgModule" [code]="ngModuleCode" />
          <p class="hint">
            Use <code>standalone: false</code> only when a component must be declared in an NgModule.
          </p>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="This Component's Decorator" [code]="thisComponentCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>standalone: true</code> is now the <strong>default</strong> — no need to declare it</li>
          <li>Applies to components, directives, and pipes alike</li>
          <li><code>standalone: false</code> is still available for NgModule compatibility</li>
          <li>Results in cleaner, less verbose component decorators</li>
          <li>Aligns with Angular's direction toward a module-free authoring model</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .comparison {
      display: flex;
      gap: 24px;
      align-items: stretch;
    }
    .comparison-column {
      flex: 1;
      min-width: 0;
    }
    .vertical-divider {
      align-self: stretch;
    }
    .column-header {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 500;
      margin: 0 0 12px;
    }
    .old-icon { color: var(--mat-sys-on-surface-variant); }
    .new-icon { color: var(--mat-sys-primary); }
    .proof-text {
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 16px;
    }
    .proof-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 8px;
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
      font-weight: 500;
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-top: 8px;
    }

    @media (max-width: 768px) {
      .comparison {
        flex-direction: column;
      }
      .vertical-divider { display: none; }
    }
  `,
})
export class StandaloneDefaultDemo {
  readonly v18Code = `// Angular 18 — standalone must be explicit
@Component({
  selector: 'app-my-component',
  standalone: true,           // <-- required
  imports: [CommonModule],
  template: \`<p>Hello!</p>\`,
})
export class MyComponent {}`;

  readonly v19Code = `// Angular 19 — standalone is the default
@Component({
  selector: 'app-my-component',
                              // <-- standalone: true is implicit!
  imports: [CommonModule],
  template: \`<p>Hello!</p>\`,
})
export class MyComponent {}`;

  readonly ngModuleCode = `// Opting out for NgModule compatibility
@Component({
  selector: 'app-legacy',
  standalone: false,          // <-- explicit opt-out
  template: \`<p>I belong to an NgModule</p>\`,
})
export class LegacyComponent {}

// Then in the module:
@NgModule({
  declarations: [LegacyComponent],
  // ...
})
export class LegacyModule {}`;

  readonly thisComponentCode = `// This component's actual decorator — no standalone!
@Component({
  selector: 'app-standalone-default-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatDividerModule,
  ],
  template: \`
    <app-feature-page
      title="Standalone by Default"
      version="v19"
    >
      ...
    </app-feature-page>
  \`,
})
export class StandaloneDefaultDemo {}
// Works perfectly — standalone: true is the default in v19+`;
}
