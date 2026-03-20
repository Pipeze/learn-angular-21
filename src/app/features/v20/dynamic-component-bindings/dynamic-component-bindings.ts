import { Component } from '@angular/core';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-dynamic-component-bindings-demo',
  imports: [FeaturePage, CodeViewer, DemoCard, MatButtonModule],
  template: `
    <app-feature-page
      title="Dynamic Component Bindings"
      version="v20"
      docsUrl="https://angular.dev/api/core/inputBinding"
    >
      <div explanation>
        <p>
          Angular 20 introduced <code>inputBinding()</code>, <code>outputBinding()</code>, and
          <code>twoWayBinding()</code> utilities for dynamic component creation via
          <code>ViewContainerRef</code>. Previously, setting inputs and outputs on dynamically
          created components was imperative and not type-safe — you had to call
          <code>setInput()</code> by string name and manually subscribe to outputs.
        </p>
        <p>
          <strong>Before (v18):</strong> Imperative <code>componentRef.setInput('name', value)</code>
          with no compile-time type checking.<br>
          <strong>After (v20):</strong> Declarative, type-safe bindings via <code>inputBinding()</code>,
          <code>outputBinding()</code>, and <code>twoWayBinding()</code> that integrate with
          Angular's change detection.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Before vs After"
          subtitle="Compare imperative v18 approach to declarative v20 bindings"
        >
          <h3>Before (v18) — Imperative</h3>
          <app-code-viewer label="Imperative approach" [code]="beforeCode" />

          <h3>After (v20) — Declarative Bindings</h3>
          <app-code-viewer label="Declarative approach" [code]="afterCode" />
        </app-demo-card>

        <app-demo-card
          title="API Surface"
          subtitle="The three new binding utilities"
        >
          <app-code-viewer label="inputBinding()" [code]="inputBindingApi" />
          <app-code-viewer label="outputBinding()" [code]="outputBindingApi" />
          <app-code-viewer label="twoWayBinding()" [code]="twoWayBindingApi" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Full example" [code]="fullExample" />
      </div>

      <div takeaways>
        <ul>
          <li><code>inputBinding()</code> provides type-safe input binding for dynamic components</li>
          <li><code>outputBinding()</code> declaratively subscribes to outputs with proper typing</li>
          <li><code>twoWayBinding()</code> enables two-way binding on model inputs for dynamic components</li>
          <li>Works with <code>ViewContainerRef.createComponent()</code> as binding options</li>
          <li>Replaces the error-prone <code>setInput()</code> string-based pattern</li>
          <li>Better developer experience with full IDE autocompletion and compile-time checks</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    h3 {
      font-size: 16px;
      font-weight: 500;
      margin: 16px 0 8px;
      color: var(--mat-sys-on-surface);
    }
    h3:first-child {
      margin-top: 0;
    }
  `,
})
export class DynamicComponentBindingsDemo {
  readonly beforeCode = `// v18 — Imperative, no type safety
const componentRef = viewContainerRef.createComponent(UserCardComponent);

// String-based, no compile-time checks
componentRef.setInput('name', 'Alice');
componentRef.setInput('age', 30);

// Manual subscription to outputs
componentRef.instance.selected.subscribe((user) => {
  console.log('Selected:', user);
});

// Must manually update inputs on change
effect(() => {
  componentRef.setInput('name', this.userName());
});`;

  readonly afterCode = `// v20 — Declarative, type-safe bindings
const componentRef = viewContainerRef.createComponent(
  UserCardComponent,
  {
    bindings: [
      inputBinding('name', () => this.userName()),
      inputBinding('age', () => this.userAge()),
      outputBinding('selected', (user) => {
        console.log('Selected:', user);
      }),
    ],
  }
);
// Inputs automatically update when signals change!`;

  readonly inputBindingApi = `import { inputBinding } from '@angular/core';

// Bind a signal or expression to an input
inputBinding('inputName', () => this.someSignal());

// The binding is type-checked:
// - 'inputName' must exist on the component
// - The expression must return the correct type`;

  readonly outputBindingApi = `import { outputBinding } from '@angular/core';

// Bind a callback to an output
outputBinding('outputName', (value) => {
  // value is correctly typed based on the output
  this.handleEvent(value);
});

// Replaces manual .subscribe() on componentRef.instance`;

  readonly twoWayBindingApi = `import { twoWayBinding } from '@angular/core';

// Bind a writable signal to a model() input
twoWayBinding('value', this.mySignal);

// Equivalent to [(value)]="mySignal" in templates
// Works with model() inputs on the child component`;

  readonly fullExample = `@Component({ ... })
export class DynamicHostComponent {
  private vcr = inject(ViewContainerRef);

  userName = signal('Alice');
  userAge = signal(30);
  selectedUser = signal<User | null>(null);

  ngOnInit() {
    this.vcr.createComponent(UserCardComponent, {
      bindings: [
        // Type-safe input binding — auto-updates with signal
        inputBinding('name', () => this.userName()),
        inputBinding('age', () => this.userAge()),

        // Type-safe output binding
        outputBinding('selected', (user) => {
          this.selectedUser.set(user);
        }),

        // Two-way binding with model() inputs
        twoWayBinding('highlighted', this.isHighlighted),
      ],
    });
  }
}`;
}
