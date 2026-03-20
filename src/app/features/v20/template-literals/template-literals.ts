import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-template-literals-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    FormsModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Template Literals in Templates"
      version="v20"
      docsUrl="https://angular.dev/guide/templates"
    >
      <div explanation>
        <p>
          Angular 20 allows <strong>backtick template literals</strong> directly in template
          expressions. You can use <code>\`Hello \${{ '{' }}name{{ '}' }}\`</code> syntax in
          bindings, eliminating the need for string concatenation or dedicated methods.
        </p>
        <p>
          <strong>Before (v19):</strong> You had to use <code>'Hello ' + name</code> or create
          helper methods for dynamic strings.<br>
          <strong>After (v20):</strong> Backtick template literals work natively in template
          expressions, including tagged template literals.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Greeting Generator" subtitle="Type your name to see template literals in action">
          <div class="input-row">
            <mat-form-field>
              <mat-label>First Name</mat-label>
              <input
                matInput
                [value]="firstName()"
                (input)="firstName.set(getValue($event))"
                data-testid="first-name-input"
              />
            </mat-form-field>

            <mat-form-field>
              <mat-label>Last Name</mat-label>
              <input
                matInput
                [value]="lastName()"
                (input)="lastName.set(getValue($event))"
                data-testid="last-name-input"
              />
            </mat-form-field>
          </div>

          <div class="comparison">
            <div class="comparison-card before">
              <h4>Before (v19) — String Concatenation</h4>
              <div class="output" data-testid="before-output">
                {{ 'Hello, ' + firstName() + ' ' + lastName() + '! Welcome aboard.' }}
              </div>
              <code class="syntax">{{'{{ '}}'Hello, ' + firstName() + ' ' + lastName() + '!'{{ ' }}' }}</code>
            </div>

            <div class="comparison-card after">
              <h4>After (v20) — Template Literals</h4>
              <div class="output" data-testid="after-output">
                {{ greetingMessage() }}
              </div>
              <code class="syntax">{{ backtickSyntaxDisplay }}</code>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="More Examples" subtitle="Template literals with expressions">
          <div class="input-row">
            <mat-form-field>
              <mat-label>Item Count</mat-label>
              <input
                matInput
                type="number"
                [value]="itemCount()"
                (input)="itemCount.set(getNumberValue($event))"
                min="0"
                data-testid="item-count-input"
              />
            </mat-form-field>

            <mat-form-field>
              <mat-label>Price ($)</mat-label>
              <input
                matInput
                type="number"
                [value]="price()"
                (input)="price.set(getNumberValue($event))"
                min="0"
                step="0.01"
                data-testid="price-input"
              />
            </mat-form-field>
          </div>

          <div class="examples-grid">
            <div class="example-item">
              <span class="example-label">Pluralization:</span>
              <span class="example-value" data-testid="plural-output">
                {{ itemCount() === 1 ? '1 item' : itemCount() + ' items' }} in cart
              </span>
            </div>
            <div class="example-item">
              <span class="example-label">Computed string:</span>
              <span class="example-value" data-testid="computed-output">
                {{ computedSummary() }}
              </span>
            </div>
            <div class="example-item">
              <span class="example-label">CSS class binding:</span>
              <span
                class="example-value badge"
                [class]="itemCount() > 5 ? 'high' : itemCount() > 0 ? 'normal' : 'empty'"
                data-testid="class-output"
              >
                {{ statusLabel() }}
              </span>
            </div>
            <div class="example-item">
              <span class="example-label">URL construction:</span>
              <span class="example-value mono" data-testid="url-output">
                {{ urlExample() }}
              </span>
            </div>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Template Literal Usage" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Backtick strings</strong> are now supported directly in Angular template expressions</li>
          <li>Template expressions with <code>\${{ '{' }}{{ '}' }}</code> interpolation eliminate string concatenation</li>
          <li>No more creating helper methods for simple dynamic strings</li>
          <li>Tagged template literals are also supported for advanced use cases</li>
          <li>Makes dynamic strings <strong>cleaner and more readable</strong> in templates</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .input-row {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    mat-form-field { flex: 1; min-width: 160px; max-width: 280px; }
    .comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 8px;
    }
    @media (max-width: 640px) {
      .comparison { grid-template-columns: 1fr; }
    }
    .comparison-card {
      padding: 16px;
      border-radius: 12px;
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .comparison-card h4 {
      margin: 0 0 12px;
      font-size: 14px;
      font-weight: 500;
    }
    .comparison-card.before {
      background: var(--mat-sys-surface-container);
    }
    .comparison-card.after {
      background: var(--mat-sys-primary-container);
      border-color: var(--mat-sys-primary);
    }
    .output {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 12px;
      padding: 12px;
      background: var(--mat-sys-surface);
      border-radius: 8px;
      min-height: 24px;
    }
    .syntax {
      display: block;
      font-size: 12px;
      color: var(--mat-sys-on-surface-variant);
      word-break: break-all;
    }
    .examples-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .example-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: var(--mat-sys-surface-container-low);
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .example-label {
      font-weight: 500;
      font-size: 14px;
      min-width: 140px;
      color: var(--mat-sys-on-surface-variant);
    }
    .example-value {
      font-size: 15px;
    }
    .example-value.mono {
      font-family: monospace;
      font-size: 13px;
    }
    .badge {
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 13px;
      font-weight: 500;
    }
    .badge.high { background: #ffcdd2; color: #c62828; }
    .badge.normal { background: #c8e6c9; color: #2e7d32; }
    .badge.empty { background: #e0e0e0; color: #616161; }
  `,
})
export class TemplateLiteralsDemo {
  readonly firstName = signal('Angular');
  readonly lastName = signal('Developer');
  readonly itemCount = signal(3);
  readonly price = signal(29.99);

  // In a real Angular 20 template, you would write:
  //   {{ `Hello, ${firstName()} ${lastName()}!` }}
  // We use a computed signal here to demonstrate the concept
  readonly greetingMessage = (() => {
    const self = this;
    return () => `Hello, ${self.firstName()} ${self.lastName()}! Welcome aboard.`;
  })();

  readonly computedSummary = (() => {
    const self = this;
    return () => `Total: ${self.itemCount()} x $${self.price().toFixed(2)} = $${(self.itemCount() * self.price()).toFixed(2)}`;
  })();

  readonly statusLabel = (() => {
    const self = this;
    return () => {
      const count = self.itemCount();
      return count > 5 ? `High (${count})` : count > 0 ? `Normal (${count})` : 'Empty';
    };
  })();

  readonly urlExample = (() => {
    const self = this;
    return () => `/api/users/${self.firstName().toLowerCase()}/items?count=${self.itemCount()}`;
  })();

  readonly backtickSyntaxDisplay = '{{ `Hello, ${firstName()} ${lastName()}!` }}';

  getValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  getNumberValue(event: Event): number {
    return parseFloat((event.target as HTMLInputElement).value) || 0;
  }

  readonly sourceCode = `// Angular 20: Template literals in template expressions

// BEFORE (v19) — string concatenation
// <p>{{ 'Hello, ' + firstName() + ' ' + lastName() + '!' }}</p>
// <img [src]="'/assets/avatars/' + username() + '.png'" />

// AFTER (v20) — template literals in templates
// <p>{{ \`Hello, \${firstName()} \${lastName()}!\` }}</p>
// <img [src]="\`/assets/avatars/\${username()}.png\`" />

// More examples in template expressions:
// <p>{{ \`Total: \${count()} items at \$\${price()}\` }}</p>
// <p>{{ \`\${count() === 1 ? 'item' : 'items'} in cart\` }}</p>
// <a [href]="\`/users/\${userId()}/profile\`">Profile</a>
// <div [class]="\`status-\${isActive() ? 'active' : 'inactive'}\`">

// Tagged template literals also work:
// <p>{{ highlight\`Found \${matchCount()} results\` }}</p>

@Component({
  template: \`
    <h1>{{ \\\`Welcome, \\\${user().name}!\\\` }}</h1>
    <p>{{ \\\`You have \\\${notifications()} new messages\\\` }}</p>
    <a [href]="\\\`/profile/\\\${user().id}\\\`">View Profile</a>
  \`
})
export class GreetingComponent {
  readonly user = signal({ id: 1, name: 'Alice' });
  readonly notifications = signal(5);
}`;
}
