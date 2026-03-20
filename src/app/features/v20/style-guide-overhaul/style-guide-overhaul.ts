import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface NamingRow {
  type: string;
  oldFile: string;
  newFile: string;
  oldClass: string;
  newClass: string;
}

@Component({
  selector: 'app-style-guide-overhaul-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="New Style Guide & Naming"
      version="v20"
      docsUrl="https://angular.dev/style-guide"
    >
      <div explanation>
        <p>
          Angular 20 overhauled the official style guide with significant naming changes.
          Component classes <strong>drop the <code>Component</code> suffix</strong>
          (e.g., <code>UserComponent</code> becomes <code>User</code>), and files
          <strong>drop the <code>.component</code> suffix</strong>
          (e.g., <code>user.component.ts</code> becomes <code>user.ts</code>).
        </p>
        <p>
          The schematics (<code>ng generate</code>) now produce files with the new naming
          by default. Existing code is unaffected -- there is no migration required.
          <strong>This very project follows the new style!</strong>
        </p>
      </div>

      <div demo>
        <app-demo-card title="Naming Comparison" subtitle="Old style vs. new style for all artifact types">
          <div class="naming-table">
            <div class="table-header">
              <span class="col-type">Type</span>
              <span class="col-old">Old File Name</span>
              <span class="col-new">New File Name</span>
              <span class="col-old">Old Class Name</span>
              <span class="col-new">New Class Name</span>
            </div>
            @for (row of namingRows; track row.type) {
              <div class="table-row">
                <span class="col-type">
                  <mat-icon class="type-icon">{{ getIcon(row.type) }}</mat-icon>
                  {{ row.type }}
                </span>
                <span class="col-old"><code>{{ row.oldFile }}</code></span>
                <span class="col-new"><code>{{ row.newFile }}</code></span>
                <span class="col-old"><code>{{ row.oldClass }}</code></span>
                <span class="col-new"><code>{{ row.newClass }}</code></span>
              </div>
            }
          </div>
        </app-demo-card>

        <app-demo-card title="This Project Uses the New Style" subtitle="Real examples from this codebase">
          <div class="proof-badge">
            <mat-icon>check_circle</mat-icon>
            <span>Every component in this project follows the Angular 20 style guide</span>
          </div>

          <div class="examples-grid">
            <div class="example-card">
              <h4>Component file</h4>
              <div class="naming-change">
                <span class="old-name">linked-signal.component.ts</span>
                <mat-icon>arrow_forward</mat-icon>
                <span class="new-name">linked-signal.ts</span>
              </div>
            </div>
            <div class="example-card">
              <h4>Class name</h4>
              <div class="naming-change">
                <span class="old-name">LinkedSignalComponent</span>
                <mat-icon>arrow_forward</mat-icon>
                <span class="new-name">LinkedSignalDemo</span>
              </div>
            </div>
            <div class="example-card">
              <h4>Shared component</h4>
              <div class="naming-change">
                <span class="old-name">code-viewer.component.ts</span>
                <mat-icon>arrow_forward</mat-icon>
                <span class="new-name">code-viewer.ts</span>
              </div>
            </div>
            <div class="example-card">
              <h4>Feature page</h4>
              <div class="naming-change">
                <span class="old-name">feature-page.component.ts</span>
                <mat-icon>arrow_forward</mat-icon>
                <span class="new-name">feature-page.ts</span>
              </div>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="What About Services?" subtitle="Services keep the .service suffix for clarity">
          <app-code-viewer label="Service naming" [code]="serviceNamingCode" />
          <p class="hint">
            Services retain the <code>.service.ts</code> suffix because a bare
            <code>auth.ts</code> is ambiguous -- it could be a model, utility, or component.
          </p>
        </app-demo-card>

        <app-demo-card title="Schematics Update" subtitle="ng generate follows the new style">
          <app-code-viewer label="Terminal" [code]="schematicsCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="File naming examples from this project" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li>No more <code>.component.ts</code> suffix -- files are just <code>user.ts</code></li>
          <li>Class names drop the <code>Component</code> suffix -- <code>UserComponent</code> becomes <code>User</code></li>
          <li>Same applies to directives (<code>.directive.ts</code> dropped) and pipes (<code>.pipe.ts</code> dropped)</li>
          <li>Services <strong>keep</strong> the <code>.service.ts</code> suffix for clarity</li>
          <li>Schematics (<code>ng generate</code>) updated to produce new-style names by default</li>
          <li>Existing code is unaffected -- no migration required</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .naming-table {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      overflow: hidden;
    }
    .table-header {
      display: grid;
      grid-template-columns: 1.2fr 1.5fr 1.5fr 1.5fr 1.5fr;
      gap: 8px;
      padding: 12px 16px;
      background: var(--mat-sys-surface-container-high);
      font-weight: 600;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--mat-sys-on-surface-variant);
    }
    .table-row {
      display: grid;
      grid-template-columns: 1.2fr 1.5fr 1.5fr 1.5fr 1.5fr;
      gap: 8px;
      padding: 12px 16px;
      border-top: 1px solid var(--mat-sys-outline-variant);
      align-items: center;
      font-size: 14px;
    }
    .table-row:hover {
      background: var(--mat-sys-surface-container);
    }
    .col-type {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 500;
    }
    .col-old code {
      color: var(--mat-sys-on-surface-variant);
      text-decoration: line-through;
      font-size: 13px;
    }
    .col-new code {
      color: var(--mat-sys-primary);
      font-weight: 500;
      font-size: 13px;
    }
    .type-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: var(--mat-sys-primary);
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
      margin-bottom: 20px;
    }
    .examples-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }
    .example-card {
      padding: 16px;
      border-radius: 12px;
      background: var(--mat-sys-surface-container);
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .example-card h4 {
      margin: 0 0 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--mat-sys-on-surface-variant);
    }
    .naming-change {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .old-name {
      color: var(--mat-sys-on-surface-variant);
      text-decoration: line-through;
      font-family: monospace;
      font-size: 13px;
    }
    .new-name {
      color: var(--mat-sys-primary);
      font-weight: 600;
      font-family: monospace;
      font-size: 13px;
    }
    .naming-change mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: var(--mat-sys-on-surface-variant);
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-top: 8px;
    }

    @media (max-width: 900px) {
      .table-header, .table-row {
        grid-template-columns: 1fr 1fr;
        font-size: 12px;
      }
      .table-header .col-old:last-of-type,
      .table-header .col-new:last-of-type,
      .table-row .col-old:last-of-type,
      .table-row .col-new:last-of-type {
        display: none;
      }
    }
  `,
})
export class StyleGuideOverhaulDemo {
  readonly namingRows: NamingRow[] = [
    {
      type: 'Component',
      oldFile: 'user.component.ts',
      newFile: 'user.ts',
      oldClass: 'UserComponent',
      newClass: 'User',
    },
    {
      type: 'Directive',
      oldFile: 'highlight.directive.ts',
      newFile: 'highlight.ts',
      oldClass: 'HighlightDirective',
      newClass: 'Highlight',
    },
    {
      type: 'Pipe',
      oldFile: 'currency.pipe.ts',
      newFile: 'currency.ts',
      oldClass: 'CurrencyPipe',
      newClass: 'Currency',
    },
    {
      type: 'Service',
      oldFile: 'auth.service.ts',
      newFile: 'auth.service.ts',
      oldClass: 'AuthService',
      newClass: 'AuthService',
    },
    {
      type: 'Guard',
      oldFile: 'auth.guard.ts',
      newFile: 'auth.guard.ts',
      oldClass: 'authGuard',
      newClass: 'authGuard',
    },
  ];

  getIcon(type: string): string {
    const icons: Record<string, string> = {
      Component: 'widgets',
      Directive: 'tune',
      Pipe: 'filter_alt',
      Service: 'settings',
      Guard: 'shield',
    };
    return icons[type] ?? 'code';
  }

  readonly serviceNamingCode = `// Services KEEP the .service suffix
// File: auth.service.ts (not just auth.ts)
@Injectable({ providedIn: 'root' })
export class AuthService {
  // ...
}

// Why? Because "auth.ts" is ambiguous:
// - Could be an auth model
// - Could be an auth utility
// - Could be an auth component
// The .service suffix provides clarity.`;

  readonly schematicsCode = `# Angular 20+ schematics generate new-style names

# Before (v18):
ng generate component user
# -> user.component.ts
# -> export class UserComponent

# After (v20):
ng generate component user
# -> user.ts
# -> export class User

# Services keep their suffix:
ng generate service auth
# -> auth.service.ts
# -> export class AuthService`;

  readonly sourceCode = `// This project's file structure (Angular 20 style):
//
// src/app/
// ├── app.ts                          // not app.component.ts
// ├── app.routes.ts
// ├── app.config.ts
// ├── core/
// │   ├── layout/
// │   │   └── shell.ts                // not shell.component.ts
// │   └── services/
// │       └── theme.service.ts        // services keep .service
// ├── shared/components/
// │   ├── feature-page.ts             // not feature-page.component.ts
// │   ├── code-viewer.ts              // not code-viewer.component.ts
// │   └── demo-card.ts                // not demo-card.component.ts
// └── features/
//     ├── v19/
//     │   └── linked-signal/
//     │       └── linked-signal.ts     // not linked-signal.component.ts
//     └── v20/
//         └── style-guide-overhaul/
//             └── style-guide-overhaul.ts

// Class names:
export class LinkedSignalDemo {}       // not LinkedSignalDemoComponent
export class FeaturePage {}            // not FeaturePageComponent
export class CodeViewer {}             // not CodeViewerComponent`;
}
