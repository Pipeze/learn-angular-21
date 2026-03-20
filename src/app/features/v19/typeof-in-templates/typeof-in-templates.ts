import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-typeof-in-templates-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule,
  ],
  template: `
    <app-feature-page
      title="typeof in Templates"
      version="v19"
      docsUrl="https://angular.dev/guide/templates/expressions"
    >
      <div explanation>
        <p>
          Angular 19 allows using the <code>typeof</code> operator
          <strong>directly in template expressions</strong>. Previously, you
          needed a helper method in the component class to check types at
          runtime. Now you can write
          <code>typeof value === 'string'</code> directly in your template.
        </p>
        <p>
          <strong>Before (v18):</strong> Create a helper like
          <code>getType(val) {{ '{' }} return typeof val; {{ '}' }}</code> in
          the component class.<br>
          <strong>After (v19):</strong> Use <code>typeof</code> inline —
          <code>&#64;if (typeof val === 'string')</code>.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Type Inspector"
          subtitle="Click the buttons to change the value's type"
        >
          <div class="button-row">
            <button
              mat-flat-button
              (click)="setString()"
              data-testid="set-string"
            >
              <mat-icon>text_fields</mat-icon>
              Set String
            </button>
            <button
              mat-flat-button
              (click)="setNumber()"
              data-testid="set-number"
            >
              <mat-icon>tag</mat-icon>
              Set Number
            </button>
            <button
              mat-flat-button
              (click)="setBoolean()"
              data-testid="set-boolean"
            >
              <mat-icon>toggle_on</mat-icon>
              Set Boolean
            </button>
          </div>

          <div class="result-area" data-testid="type-result">
            <p>
              <strong>Current value:</strong>
              <code>{{ value() }}</code>
            </p>
            <p>
              <strong>typeof result:</strong>
              <code data-testid="typeof-output">{{ typeof value() }}</code>
            </p>
          </div>

          <div class="type-display">
            @switch (typeof value()) {
              @case ('string') {
                <div class="type-badge string">
                  <mat-icon>text_fields</mat-icon>
                  This is a <strong>string</strong> — could render in a text input
                </div>
              }
              @case ('number') {
                <div class="type-badge number">
                  <mat-icon>tag</mat-icon>
                  This is a <strong>number</strong> — could render in a numeric slider
                </div>
              }
              @case ('boolean') {
                <div class="type-badge boolean">
                  <mat-icon>toggle_on</mat-icon>
                  This is a <strong>boolean</strong> — could render as a toggle
                </div>
              }
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Template" [code]="templateSource" />
        <app-code-viewer label="Component Class" [code]="classSource" />
      </div>

      <div takeaways>
        <ul>
          <li>
            <code>typeof</code> works <strong>directly in template
            expressions</strong> — no helper methods needed
          </li>
          <li>
            Works with <code>&#64;if</code>, <code>&#64;switch</code>, and
            interpolation
          </li>
          <li>
            Supports all JavaScript types: <code>'string'</code>,
            <code>'number'</code>, <code>'boolean'</code>,
            <code>'object'</code>, <code>'undefined'</code>, etc.
          </li>
          <li>
            Useful for rendering dynamic forms, config editors, or
            polymorphic data
          </li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .button-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 24px;
    }

    .result-area {
      padding: 16px;
      border-radius: 8px;
      background: var(--mat-sys-surface-container);
      margin-bottom: 16px;
    }

    .result-area p {
      margin: 4px 0;
    }

    .type-display {
      margin-top: 16px;
    }

    .type-badge {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border-radius: 12px;
      font-size: 15px;
    }

    .type-badge.string {
      background: rgba(76, 175, 80, 0.1);
      border: 1px solid rgba(76, 175, 80, 0.3);
      color: var(--mat-sys-on-surface);
    }

    .type-badge.number {
      background: rgba(33, 150, 243, 0.1);
      border: 1px solid rgba(33, 150, 243, 0.3);
      color: var(--mat-sys-on-surface);
    }

    .type-badge.boolean {
      background: rgba(255, 152, 0, 0.1);
      border: 1px solid rgba(255, 152, 0, 0.3);
      color: var(--mat-sys-on-surface);
    }
  `,
})
export class TypeofInTemplatesDemo {
  readonly value = signal<string | number | boolean>('Hello Angular 19!');

  setString(): void {
    this.value.set('Hello Angular 19!');
  }

  setNumber(): void {
    this.value.set(42);
  }

  setBoolean(): void {
    this.value.set(true);
  }

  readonly templateSource = `<!-- typeof works directly in Angular 19 templates -->

<p>typeof result: {{ typeof value() }}</p>

@switch (typeof value()) {
  @case ('string') {
    <p>This is a string — render a text input</p>
  }
  @case ('number') {
    <p>This is a number — render a slider</p>
  }
  @case ('boolean') {
    <p>This is a boolean — render a toggle</p>
  }
}`;

  readonly classSource = `@Component({ ... })
export class TypeofInTemplatesDemo {
  // A signal that can hold different types
  readonly value = signal<string | number | boolean>(
    'Hello Angular 19!'
  );

  setString(): void {
    this.value.set('Hello Angular 19!');
  }

  setNumber(): void {
    this.value.set(42);
  }

  setBoolean(): void {
    this.value.set(true);
  }
}`;
}
