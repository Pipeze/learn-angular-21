import { Component, signal, computed } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-exponentiation-in-void-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="**, in, void Operators"
      version="v20"
      docsUrl="https://angular.dev/guide/templates"
    >
      <div explanation>
        <p>
          Angular 20 added support for the <strong>exponentiation operator</strong> <code>**</code>,
          the <strong>in operator</strong>, and the <strong>void operator</strong> directly in
          template expressions. Previously, these required component methods as workarounds.
        </p>
        <p>
          This is part of the broader effort to bring Angular templates closer to full JavaScript
          expression support, reducing boilerplate and making templates more expressive.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Exponentiation Operator **" subtitle="Calculate powers directly in templates">
          <div class="input-row">
            <mat-form-field>
              <mat-label>Base</mat-label>
              <input
                matInput
                type="number"
                [value]="base()"
                (input)="base.set(getNumberValue($event))"
                data-testid="base-input"
              />
            </mat-form-field>

            <span class="operator-symbol">**</span>

            <mat-form-field>
              <mat-label>Exponent</mat-label>
              <input
                matInput
                type="number"
                [value]="exponent()"
                (input)="exponent.set(getNumberValue($event))"
                data-testid="exponent-input"
              />
            </mat-form-field>

            <span class="equals">=</span>

            <span class="result" data-testid="power-result">{{ powerResult() }}</span>
          </div>

          <div class="quick-examples">
            <h4>Quick Examples</h4>
            <div class="examples-row">
              @for (example of powerExamples; track example.label) {
                <button
                  mat-stroked-button
                  (click)="base.set(example.base); exponent.set(example.exp)"
                  class="example-button"
                >
                  {{ example.label }} = {{ example.result }}
                </button>
              }
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="in Operator" subtitle="Check property existence directly in templates">
          <div class="property-checker">
            <mat-form-field>
              <mat-label>Property to check</mat-label>
              <input
                matInput
                [value]="propertyName()"
                (input)="propertyName.set(getValue($event))"
                data-testid="property-input"
              />
            </mat-form-field>

            <div class="object-display">
              <h4>Test object:</h4>
              <pre>{{ objectDisplay }}</pre>
            </div>

            <div class="check-result" data-testid="in-result">
              <mat-chip-set>
                <mat-chip [highlighted]="hasProperty()">
                  '{{ propertyName() }}' in object: <strong>{{ hasProperty() }}</strong>
                </mat-chip>
              </mat-chip-set>
            </div>

            <div class="quick-examples">
              <h4>Try these keys:</h4>
              <div class="examples-row">
                @for (key of sampleKeys; track key) {
                  <button
                    mat-stroked-button
                    (click)="propertyName.set(key)"
                    [class.found]="keyInObject(key)"
                    [class.not-found]="!keyInObject(key)"
                    class="key-button"
                  >
                    '{{ key }}' {{ keyInObject(key) ? 'exists' : 'missing' }}
                  </button>
                }
              </div>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="void Operator" subtitle="Discard return values in template expressions">
          <div class="void-demo">
            <p>
              The <code>void</code> operator evaluates an expression and returns <code>undefined</code>.
              Useful for event handlers where you want to call a method but discard its return value.
            </p>

            <div class="void-example">
              <div class="example-row">
                <span class="example-label">Click count:</span>
                <span class="example-value" data-testid="click-count">{{ clickCount() }}</span>
              </div>
              <div class="button-row">
                <button
                  mat-flat-button
                  (click)="incrementCount()"
                  data-testid="void-button"
                >
                  <mat-icon>add</mat-icon>
                  Increment (uses void)
                </button>
                <button
                  mat-stroked-button
                  (click)="clickCount.set(0)"
                >
                  <mat-icon>restart_alt</mat-icon>
                  Reset
                </button>
              </div>
            </div>

            <div class="void-explanation">
              <mat-chip-set>
                <mat-chip>void 0 === undefined: <strong>true</strong></mat-chip>
                <mat-chip>void 'hello' === undefined: <strong>true</strong></mat-chip>
                <mat-chip>void (1 + 2) === undefined: <strong>true</strong></mat-chip>
              </mat-chip-set>
            </div>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Template Operators" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>**</code> for exponentiation — <code>2 ** 10 = 1024</code> directly in templates</li>
          <li><code>'key' in obj</code> for property checking without helper methods</li>
          <li><code>void</code> for discarding return values in expressions</li>
          <li>No more boilerplate helper methods for basic JS operations</li>
          <li>Part of bringing Angular templates <strong>closer to full JavaScript expression support</strong></li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .input-row {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    mat-form-field { max-width: 160px; }
    .operator-symbol {
      font-size: 24px;
      font-weight: 700;
      color: var(--mat-sys-primary);
      font-family: monospace;
    }
    .equals {
      font-size: 24px;
      font-weight: 500;
      color: var(--mat-sys-on-surface-variant);
    }
    .result {
      font-size: 28px;
      font-weight: 700;
      color: var(--mat-sys-primary);
      font-family: monospace;
      min-width: 80px;
    }
    .quick-examples {
      margin-top: 16px;
    }
    .quick-examples h4 {
      margin: 0 0 8px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .examples-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .example-button {
      font-family: monospace;
    }
    .property-checker {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .property-checker mat-form-field {
      max-width: 280px;
    }
    .object-display {
      padding: 12px 16px;
      background: var(--mat-sys-surface-container-low);
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .object-display h4 {
      margin: 0 0 8px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .object-display pre {
      margin: 0;
      font-size: 13px;
    }
    .check-result {
      padding: 8px 0;
    }
    .key-button {
      font-family: monospace;
      font-size: 13px;
    }
    .key-button.found {
      color: #2e7d32;
    }
    .key-button.not-found {
      color: #c62828;
    }
    .void-demo {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .void-example {
      padding: 16px;
      background: var(--mat-sys-surface-container-low);
      border-radius: 12px;
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .example-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    .example-label {
      font-weight: 500;
      font-size: 15px;
    }
    .example-value {
      font-size: 24px;
      font-weight: 700;
      font-family: monospace;
      color: var(--mat-sys-primary);
    }
    .button-row {
      display: flex;
      gap: 12px;
    }
    .void-explanation {
      padding-top: 8px;
    }
  `,
})
export class ExponentiationInVoidDemo {
  readonly base = signal(2);
  readonly exponent = signal(10);
  readonly propertyName = signal('name');
  readonly clickCount = signal(0);

  readonly testObject: Record<string, unknown> = {
    name: 'Angular',
    version: 20,
    stable: true,
    framework: 'frontend',
  };

  readonly objectDisplay = JSON.stringify(this.testObject, null, 2);

  readonly sampleKeys = ['name', 'version', 'stable', 'framework', 'backend', 'age'];

  readonly powerExamples = [
    { base: 2, exp: 10, label: '2 ** 10', result: 1024 },
    { base: 3, exp: 3, label: '3 ** 3', result: 27 },
    { base: 10, exp: 6, label: '10 ** 6', result: 1000000 },
    { base: 5, exp: 0, label: '5 ** 0', result: 1 },
  ];

  readonly powerResult = computed(() => {
    const result = Math.pow(this.base(), this.exponent());
    return Number.isFinite(result) ? result : 'Infinity';
  });

  readonly hasProperty = computed(() => this.propertyName() in this.testObject);

  keyInObject(key: string): boolean {
    return key in this.testObject;
  }

  incrementCount(): void {
    this.clickCount.update(c => c + 1);
  }

  getValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  getNumberValue(event: Event): number {
    return parseFloat((event.target as HTMLInputElement).value) || 0;
  }

  readonly sourceCode = `// Angular 20: **, in, and void operators in templates

// EXPONENTIATION OPERATOR **
// Before (v19):
// <p>{{ pow(base, exponent) }}</p>  // needed helper method
// pow(b: number, e: number) { return Math.pow(b, e); }

// After (v20):
// <p>{{ base() ** exponent() }}</p>
// <p>{{ 2 ** 10 }}</p>     // 1024
// <p>{{ 10 ** 6 }}</p>     // 1000000

// IN OPERATOR
// Before (v19):
// <p>{{ hasKey(obj, 'name') }}</p>  // needed helper method
// hasKey(obj: any, key: string) { return key in obj; }

// After (v20):
// <p>{{ 'name' in user() }}</p>
// @if ('email' in user()) {
//   <span>{{ user().email }}</span>
// }

// VOID OPERATOR
// Before (v19):
// (click)="doSomething()"  // return value ignored implicitly

// After (v20):
// <button (click)="void handleClick()">Click</button>
// <p>{{ void sideEffect() ?? 'default' }}</p>

@Component({
  template: \`
    <!-- Exponentiation -->
    <p>2 to the power of 10 = {{ 2 ** 10 }}</p>
    <p>{{ base() ** exponent() }}</p>

    <!-- Property checking -->
    @if ('email' in user()) {
      <p>Email: {{ user().email }}</p>
    }

    <!-- Void -->
    <button (click)="void logClick()">Click Me</button>
  \`
})`;
}
