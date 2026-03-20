import { Component, signal, computed } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-let-syntax-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule,
  ],
  template: `
    <app-feature-page
      title="@let Syntax"
      version="v19"
      docsUrl="https://angular.dev/guide/templates/let"
    >
      <div explanation>
        <p>
          Angular 19 stabilized the <code>&#64;let</code> syntax for declaring
          <strong>local template variables</strong>. Instead of the
          <code>*ngIf="expr as var"</code> hack or creating extra wrapper
          components, you can now write
          <code>&#64;let result = someExpression();</code> to create a local
          binding directly in the template.
        </p>
        <p>
          <strong>Before (v18):</strong> Abuse <code>*ngIf</code> with
          <code>as</code> or create intermediate computed signals in the
          class.<br>
          <strong>After (v19):</strong> <code>&#64;let</code> makes template
          variables declarative and readable.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Counter with @let"
          subtitle="Local variables avoid repeated signal reads"
        >
          <div class="button-row">
            <button mat-flat-button (click)="decrement()" data-testid="decrement">
              <mat-icon>remove</mat-icon>
            </button>
            <button mat-flat-button (click)="increment()" data-testid="increment">
              <mat-icon>add</mat-icon>
            </button>
            <button mat-stroked-button (click)="reset()" data-testid="reset">
              Reset
            </button>
          </div>

          @let count = counter();
          @let doubled = doubledCounter();
          @let label = count === 1 ? 'time' : 'times';
          @let summary = 'Clicked ' + count + ' ' + label + ' (doubled: ' + doubled + ')';

          <div class="result-area" data-testid="let-result">
            <p><strong>counter():</strong> <code>{{ count }}</code></p>
            <p><strong>doubledCounter():</strong> <code>{{ doubled }}</code></p>
            <p><strong>label:</strong> <code>{{ label }}</code></p>
            <p><strong>summary:</strong> <code>{{ summary }}</code></p>
          </div>

          <p class="hint">
            All four variables above are declared with <code>&#64;let</code> in
            the template. No helper methods needed!
          </p>
        </app-demo-card>

        <app-demo-card
          title="Combining Multiple Signals"
          subtitle="Use @let to simplify complex template expressions"
        >
          @let total = counter() * price();
          @let formatted = '$' + total.toFixed(2);
          @let expensive = total > 50;

          <div class="result-area">
            <p>
              <strong>Unit price:</strong> \${{ price().toFixed(2) }} &times;
              <strong>Quantity:</strong> {{ counter() }} =
              <strong>Total:</strong>
              <code [class.expensive]="expensive" data-testid="total">{{ formatted }}</code>
            </p>
            @if (expensive) {
              <p class="warning">
                <mat-icon>warning</mat-icon>
                Over $50 — consider a discount!
              </p>
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Template (@let syntax)" [code]="templateSource" />
        <app-code-viewer label="Component Class" [code]="classSource" />
      </div>

      <div takeaways>
        <ul>
          <li>
            <code>&#64;let</code> creates <strong>declarative local
            variables</strong> directly in templates
          </li>
          <li>
            Avoids repeating the same expression multiple times in a template
          </li>
          <li>
            Works with signals, pipes, method calls, and any expression
          </li>
          <li>
            Replaces the <code>*ngIf="expr as var"</code> workaround for
            local bindings
          </li>
          <li>
            Variables are <strong>block-scoped</strong> within their template
            context
          </li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .button-row {
      display: flex;
      gap: 12px;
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

    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
    }

    .expensive {
      color: #e53935;
      font-weight: 600;
    }

    .warning {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #e53935;
      font-weight: 500;
      margin-top: 12px;
    }

    .warning mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
  `,
})
export class LetSyntaxDemo {
  readonly counter = signal(0);
  readonly price = signal(12.99);
  readonly doubledCounter = computed(() => this.counter() * 2);

  increment(): void {
    this.counter.update(c => c + 1);
  }

  decrement(): void {
    this.counter.update(c => Math.max(0, c - 1));
  }

  reset(): void {
    this.counter.set(0);
  }

  readonly templateSource = `<!-- Declare local variables with @let -->
@let count = counter();
@let doubled = doubledCounter();
@let label = count === 1 ? 'time' : 'times';
@let summary = 'Clicked ' + count + ' ' + label
  + ' (doubled: ' + doubled + ')';

<p>{{ count }}</p>
<p>{{ doubled }}</p>
<p>{{ summary }}</p>

<!-- Combine multiple signals -->
@let total = counter() * price();
@let formatted = '$' + total.toFixed(2);
@let expensive = total > 50;

<p>Total: {{ formatted }}</p>
@if (expensive) {
  <p>Over $50 — consider a discount!</p>
}`;

  readonly classSource = `@Component({ ... })
export class LetSyntaxDemo {
  readonly counter = signal(0);
  readonly price = signal(12.99);
  readonly doubledCounter = computed(
    () => this.counter() * 2
  );

  increment(): void {
    this.counter.update(c => c + 1);
  }

  decrement(): void {
    this.counter.update(c => Math.max(0, c - 1));
  }

  reset(): void {
    this.counter.set(0);
  }
}`;
}
