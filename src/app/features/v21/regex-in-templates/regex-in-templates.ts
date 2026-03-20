import { Component, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-regex-in-templates-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatFormFieldModule, MatInputModule, MatIconModule,
  ],
  template: `
    <app-feature-page
      title="RegExp in Templates"
      version="v21"
      docsUrl="https://angular.dev/guide/templates/expressions"
    >
      <div explanation>
        <p>
          Angular 21 allows <strong>RegExp literals directly in template expressions</strong>.
          You can write <code>/pattern/.test(value)</code> in bindings without creating a
          component method. This brings templates closer to full JavaScript expressiveness.
        </p>
        <p>
          <strong>Before (v20):</strong> You needed a helper method like
          <code>isEmail(val) {{ '{' }} return /pattern/.test(val); {{ '}' }}</code> in the class.<br>
          <strong>After (v21):</strong> Write <code>/^[^&#64;]+&#64;[^&#64;]+/.test(value())</code>
          directly in the template — no helper needed.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Live Regex Validator"
          subtitle="Type in the input and watch regex validations run in real-time"
        >
          <mat-form-field class="full-width">
            <mat-label>Enter text to validate</mat-label>
            <input
              matInput
              [value]="inputValue()"
              (input)="inputValue.set($any($event.target).value)"
              placeholder="Try: hello@example.com, 555-1234, 90210..."
              data-testid="regex-input"
            />
          </mat-form-field>

          <div class="validations" data-testid="validation-results">
            <div class="validation-item" [class.pass]="isEmail()" [class.fail]="inputValue() && !isEmail()">
              <mat-icon>{{ isEmail() ? 'check_circle' : 'cancel' }}</mat-icon>
              <div class="validation-info">
                <strong>Email</strong>
                <code>/^[^&#64;\\s]+&#64;[^&#64;\\s]+\\.[^&#64;\\s]+$/.test(value)</code>
              </div>
              <span class="validation-result">{{ isEmail() ? 'MATCH' : 'NO MATCH' }}</span>
            </div>

            <div class="validation-item" [class.pass]="isPhone()" [class.fail]="inputValue() && !isPhone()">
              <mat-icon>{{ isPhone() ? 'check_circle' : 'cancel' }}</mat-icon>
              <div class="validation-info">
                <strong>Phone Number</strong>
                <code>/^\\+?\\d{{ '{' }}1,3{{ '}' }}[-.\\s]?\\(?\\d{{ '{' }}1,4{{ '}' }}\\)?[-.\\s]?\\d{{ '{' }}3,4{{ '}' }}[-.\\s]?\\d{{ '{' }}3,4{{ '}' }}$/.test(value)</code>
              </div>
              <span class="validation-result">{{ isPhone() ? 'MATCH' : 'NO MATCH' }}</span>
            </div>

            <div class="validation-item" [class.pass]="isPostalCode()" [class.fail]="inputValue() && !isPostalCode()">
              <mat-icon>{{ isPostalCode() ? 'check_circle' : 'cancel' }}</mat-icon>
              <div class="validation-info">
                <strong>US Postal Code</strong>
                <code>/^\\d{{ '{' }}5{{ '}' }}(-\\d{{ '{' }}4{{ '}' }})?$/.test(value)</code>
              </div>
              <span class="validation-result">{{ isPostalCode() ? 'MATCH' : 'NO MATCH' }}</span>
            </div>

            <div class="validation-item" [class.pass]="isUrl()" [class.fail]="inputValue() && !isUrl()">
              <mat-icon>{{ isUrl() ? 'check_circle' : 'cancel' }}</mat-icon>
              <div class="validation-info">
                <strong>URL</strong>
                <code>/^https?:\\/\\/.+\\..+/.test(value)</code>
              </div>
              <span class="validation-result">{{ isUrl() ? 'MATCH' : 'NO MATCH' }}</span>
            </div>

            <div class="validation-item" [class.pass]="isHexColor()" [class.fail]="inputValue() && !isHexColor()">
              <mat-icon>{{ isHexColor() ? 'check_circle' : 'cancel' }}</mat-icon>
              <div class="validation-info">
                <strong>Hex Color</strong>
                <code>/^#([0-9a-fA-F]{{ '{' }}3{{ '}' }}|[0-9a-fA-F]{{ '{' }}6{{ '}' }})$/.test(value)</code>
              </div>
              <span class="validation-result">{{ isHexColor() ? 'MATCH' : 'NO MATCH' }}</span>
            </div>
          </div>

          <p class="hint">
            In Angular 21, all of these regex checks can live directly in the template
            without helper methods. The above uses computed signals for clarity,
            but the template syntax supports <code>/pattern/.test()</code> inline.
          </p>
        </app-demo-card>

        <app-demo-card
          title="Quick Test Values"
          subtitle="Click to try different patterns"
        >
          <div class="quick-values">
            @for (example of examples; track example.value) {
              <button
                class="example-chip"
                (click)="inputValue.set(example.value)"
              >
                <mat-icon>{{ example.icon }}</mat-icon>
                {{ example.value }}
              </button>
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="RegExp in Templates" [code]="templateCode" />
        <app-code-viewer label="Before vs After" [code]="beforeAfterCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>RegExp literals in templates</strong> — <code>/pattern/.test()</code> directly in bindings</li>
          <li>No more helper methods for simple regex checks</li>
          <li>Works with <code>&#64;if</code> conditions: <code>&#64;if (/^\\d+$/.test(value()))</code></li>
          <li>Works in interpolation: <code>{{ '{{' }} /ok/.test(status()) ? 'Yes' : 'No' {{ '}}' }}</code></li>
          <li>Part of Angular 21's broader template expression enhancements</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .full-width {
      width: 100%;
      max-width: 500px;
      margin-bottom: 16px;
    }
    .validations {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 16px;
    }
    .validation-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface-container-low);
      transition: all 0.2s ease;
    }
    .validation-item.pass {
      background: rgba(76, 175, 80, 0.08);
      border-color: rgba(76, 175, 80, 0.3);
    }
    .validation-item.pass mat-icon {
      color: #4caf50;
    }
    .validation-item.fail mat-icon {
      color: var(--mat-sys-error);
    }
    .validation-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .validation-info code {
      font-size: 12px;
      color: var(--mat-sys-on-surface-variant);
    }
    .validation-result {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.5px;
      white-space: nowrap;
    }
    .validation-item.pass .validation-result {
      color: #4caf50;
    }
    .validation-item.fail .validation-result {
      color: var(--mat-sys-error);
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
    }
    .quick-values {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .example-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 20px;
      border: 1px solid var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface-container-low);
      color: var(--mat-sys-on-surface);
      cursor: pointer;
      font-size: 14px;
      font-family: monospace;
      transition: background 0.15s ease;
    }
    .example-chip:hover {
      background: var(--mat-sys-surface-container);
    }
    .example-chip mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: var(--mat-sys-primary);
    }
  `,
})
export class RegexInTemplatesDemo {
  readonly inputValue = signal('');

  readonly examples = [
    { value: 'user@example.com', icon: 'email' },
    { value: '+1-555-123-4567', icon: 'phone' },
    { value: '90210', icon: 'location_on' },
    { value: 'https://angular.dev', icon: 'link' },
    { value: '#3f51b5', icon: 'palette' },
    { value: 'not-valid', icon: 'error_outline' },
  ];

  // In Angular 21, these could be inline in the template:
  //   @if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputValue())) { ... }
  // Using methods here for multiple references, but the regex syntax works in templates.

  isEmail(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.inputValue());
  }

  isPhone(): boolean {
    return /^\+?\d{1,3}[-.\s]?\(?\d{1,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}$/.test(this.inputValue());
  }

  isPostalCode(): boolean {
    return /^\d{5}(-\d{4})?$/.test(this.inputValue());
  }

  isUrl(): boolean {
    return /^https?:\/\/.+\..+/.test(this.inputValue());
  }

  isHexColor(): boolean {
    return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(this.inputValue());
  }

  readonly templateCode = `<!-- Angular 21: RegExp literals directly in templates -->

<!-- In @if conditions -->
@if (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email())) {
  <p>Valid email address!</p>
}

<!-- In interpolation -->
<span>{{ /^\\d{5}$/.test(zip()) ? 'Valid ZIP' : 'Invalid ZIP' }}</span>

<!-- In [class] bindings -->
<div [class.valid]="/^https?:\\/\\/.+/.test(url())">
  {{ url() }}
</div>

<!-- In @switch -->
@if (/^#[0-9a-fA-F]{3,6}$/.test(color())) {
  <div [style.background]="color()">Color preview</div>
}

<!-- Combining with @let -->
@let isValidPhone = /^\\+?\\d{10,15}$/.test(phone());
@if (isValidPhone) {
  <mat-icon>check_circle</mat-icon>
}`;

  readonly beforeAfterCode = `// BEFORE (v20): Helper methods required
@Component({
  template: \`
    @if (isValidEmail(email())) {
      <p>Valid!</p>
    }
  \`
})
export class MyComponent {
  email = signal('');

  // Had to create this method just for a regex check
  isValidEmail(value: string): boolean {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
  }
}

// AFTER (v21): Regex directly in template
@Component({
  template: \`
    @if (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email())) {
      <p>Valid!</p>
    }
  \`
})
export class MyComponent {
  email = signal('');
  // No helper method needed!
}`;
}
