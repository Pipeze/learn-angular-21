import { Component } from '@angular/core';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-host-binding-typecheck-demo',
  imports: [FeaturePage, CodeViewer, DemoCard],
  template: `
    <app-feature-page
      title="Host Binding Type Checking"
      version="v20"
      docsUrl="https://angular.dev/reference/configs/angular-compiler-options#typecheckhostbindings"
    >
      <div explanation>
        <p>
          Angular 20 enabled <code>typeCheckHostBindings</code> by default in the compiler options.
          This means host bindings such as
          <code>host: &#123; '[class.active]': 'isActive()' &#125;</code> are now type-checked at
          compile time, catching errors early.
        </p>
        <p>
          <strong>Before (v19):</strong> Typos or wrong types in host bindings were only caught at
          runtime, leading to silent failures or confusing bugs.<br>
          <strong>After (v20):</strong> The Angular compiler validates host binding expressions just
          like template expressions, providing compile-time safety.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="tsconfig Configuration"
          subtitle="The compiler option that enables host binding type checking"
        >
          <app-code-viewer label="tsconfig.json" [code]="tsconfigCode" />
          <p class="note">
            In Angular 20, this is <strong>enabled by default</strong> for new projects.
            Existing projects upgrading from v19 may need to explicitly opt in.
          </p>
        </app-demo-card>

        <app-demo-card
          title="Valid Host Bindings"
          subtitle="Examples that pass compile-time type checking"
        >
          <app-code-viewer label="Valid examples" [code]="validExamples" />
        </app-demo-card>

        <app-demo-card
          title="Invalid Host Bindings"
          subtitle="Examples that would now be caught by the compiler"
        >
          <app-code-viewer label="Compile errors" [code]="invalidExamples" />
        </app-demo-card>

        <app-demo-card
          title="What Gets Checked"
          subtitle="Types of host bindings validated by the compiler"
        >
          <app-code-viewer label="Binding types" [code]="bindingTypes" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="tsconfig.json" [code]="tsconfigCode" />
        <app-code-viewer label="Component with host bindings" [code]="fullComponent" />
      </div>

      <div takeaways>
        <ul>
          <li><code>typeCheckHostBindings</code> is enabled by default in Angular 20</li>
          <li>Catches typos in host binding expressions at compile time (e.g., referencing a non-existent property)</li>
          <li>Validates types for <code>[class.*]</code>, <code>[style.*]</code>, <code>[attr.*]</code>, and property bindings</li>
          <li>Event bindings in <code>(event)</code> syntax within host are also checked</li>
          <li>Configured via <code>angularCompilerOptions</code> in <code>tsconfig.json</code></li>
          <li>Significantly reduces runtime bugs from silent host binding failures</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .note {
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
      font-style: italic;
      margin-top: 12px;
    }
  `,
})
export class HostBindingTypecheckDemo {
  readonly tsconfigCode = `// tsconfig.json
{
  "angularCompilerOptions": {
    // Enabled by default in Angular 20!
    "typeCheckHostBindings": true
  }
}`;

  readonly validExamples = `@Component({
  selector: 'app-status-badge',
  host: {
    // Class binding — isActive() returns boolean ✅
    '[class.active]': 'isActive()',

    // Style binding — width() returns string ✅
    '[style.width]': 'width()',

    // Attribute binding — ariaLabel() returns string ✅
    '[attr.aria-label]': 'ariaLabel()',

    // Event binding — handleClick exists ✅
    '(click)': 'handleClick($event)',
  },
})
export class StatusBadge {
  isActive = signal(false);       // boolean — correct for class binding
  width = signal('100px');        // string — correct for style binding
  ariaLabel = signal('Status');   // string — correct for attr binding

  handleClick(event: MouseEvent) {
    // properly typed event handler
  }
}`;

  readonly invalidExamples = `@Component({
  host: {
    // ❌ ERROR: Property 'isActve' does not exist (typo!)
    '[class.active]': 'isActve()',

    // ❌ ERROR: Property 'colour' does not exist
    '[style.color]': 'colour()',

    // ❌ ERROR: 'handleClck' is not a method (typo!)
    '(click)': 'handleClck($event)',

    // ❌ ERROR: Type 'number' is not assignable to type 'string'
    // for attribute bindings
    '[attr.aria-label]': 'count()',
    // where count = signal(42) — number, not string
  },
})
export class BrokenComponent {
  isActive = signal(false);
  color = signal('red');
  count = signal(42);

  handleClick(event: MouseEvent) { }
}`;

  readonly bindingTypes = `// All these host binding types are now type-checked:

host: {
  // 1. Property bindings
  '[hidden]': 'isHidden()',        // must be boolean-compatible

  // 2. Class bindings
  '[class.active]': 'isActive()',  // must be boolean-compatible
  '[class]': 'cssClasses()',       // must be string/string[]

  // 3. Style bindings
  '[style.width]': 'width()',      // must be string
  '[style.width.px]': 'widthPx()',// must be number

  // 4. Attribute bindings
  '[attr.role]': 'role()',         // must be string | null

  // 5. Event bindings
  '(click)': 'onClick($event)',    // method must exist
  '(keydown.enter)': 'onEnter()', // method must exist
}`;

  readonly fullComponent = `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-alert-banner',
  host: {
    // All bindings are now type-checked at compile time
    '[class.visible]': 'isVisible()',
    '[class.error]': 'isError()',
    '[style.background-color]': 'bgColor()',
    '[attr.role]': 'role()',
    '[attr.aria-live]': 'ariaLive()',
    '(click)': 'dismiss()',
  },
  template: \`<ng-content />\`,
})
export class AlertBanner {
  readonly isVisible = signal(true);
  readonly isError = signal(false);
  readonly bgColor = signal('#e8f5e9');
  readonly role = signal('alert');
  readonly ariaLive = signal<'polite' | 'assertive'>('polite');

  dismiss() {
    this.isVisible.set(false);
  }
}`;
}
