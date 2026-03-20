import { Component, signal, effect, computed } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-effect-timing-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule,
  ],
  template: `
    <app-feature-page
      title="Effect Timing Changes"
      version="v19"
      docsUrl="https://angular.dev/guide/signals#effects"
    >
      <div explanation>
        <p>
          In Angular 19, effects run <strong>during change detection</strong>
          instead of as microtasks. The <code>allowSignalWrites</code> option
          was removed — effects can now <strong>always write to
          signals</strong>. This aligns effects with Angular's rendering
          cycle for better predictability.
        </p>
        <p>
          <strong>Before (v18):</strong> Writing to a signal inside
          <code>effect()</code> required
          <code>{{ '{' }} allowSignalWrites: true {{ '}' }}</code>. Effects ran
          as microtasks, making timing unpredictable.<br>
          <strong>After (v19):</strong> Signal writes in effects are always
          allowed. Effects execute synchronously during change detection and
          are glitch-free within a single CD cycle.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Effect with Signal Writes"
          subtitle="The effect tracks count changes and writes to a log signal"
        >
          <div class="button-row">
            <button
              mat-flat-button
              (click)="increment()"
              data-testid="increment"
            >
              <mat-icon>add</mat-icon>
              Increment
            </button>
            <button
              mat-flat-button
              (click)="decrement()"
              data-testid="decrement"
            >
              <mat-icon>remove</mat-icon>
              Decrement
            </button>
            <button
              mat-stroked-button
              (click)="clearLog()"
              data-testid="clear-log"
            >
              <mat-icon>delete_sweep</mat-icon>
              Clear Log
            </button>
          </div>

          <div class="counter-display" data-testid="counter-display">
            <span class="counter-value">{{ count() }}</span>
            <span class="counter-label">Current Count</span>
          </div>

          <div class="parity-display" data-testid="parity-display">
            <span class="parity-value">{{ parity() }}</span>
            <span class="parity-label">
              Parity (written by effect)
            </span>
          </div>

          <div class="log-area" data-testid="effect-log">
            <h4>Effect Log</h4>
            @for (entry of log(); track $index) {
              <div class="log-entry">
                <mat-icon>chevron_right</mat-icon>
                <span>{{ entry }}</span>
              </div>
            } @empty {
              <p class="hint">
                Click Increment or Decrement to trigger the effect.
              </p>
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Component (effect with signal writes)" [code]="sourceCode" />
        <app-code-viewer label="Before (v18) vs After (v19)" [code]="comparisonCode" />
      </div>

      <div takeaways>
        <ul>
          <li>
            Effects run <strong>during change detection</strong>, not as
            microtasks
          </li>
          <li>
            <code>allowSignalWrites</code> option was <strong>removed</strong>
            — signal writes in effects are always allowed
          </li>
          <li>
            Effects are <strong>glitch-free</strong> within a single change
            detection cycle
          </li>
          <li>
            More predictable timing — effects see a consistent snapshot of
            signal state
          </li>
          <li>
            Still use <code>computed()</code> for derived state — effects are
            for side effects like logging, syncing, or writing to other signals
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

    .counter-display, .parity-display {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
      border-radius: 12px;
      background: var(--mat-sys-surface-container);
      margin-bottom: 16px;
    }

    .counter-value, .parity-value {
      font-size: 36px;
      font-weight: 600;
      color: var(--mat-sys-primary);
    }

    .counter-label, .parity-label {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
      margin-top: 4px;
    }

    .log-area {
      padding: 16px;
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
      max-height: 240px;
      overflow-y: auto;
    }

    .log-area h4 {
      margin: 0 0 12px;
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--mat-sys-on-surface-variant);
    }

    .log-entry {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 0;
      font-family: monospace;
      font-size: 13px;
      color: var(--mat-sys-on-surface);
    }

    .log-entry mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
      color: var(--mat-sys-primary);
    }

    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin: 0;
    }
  `,
})
export class EffectTimingDemo {
  readonly count = signal(0);
  readonly log = signal<string[]>([]);
  readonly parity = signal('even');

  constructor() {
    // In v19, effects can write to signals without allowSignalWrites
    effect(() => {
      const current = this.count();
      this.parity.set(current % 2 === 0 ? 'even' : 'odd');
      this.log.update(entries => [
        ...entries,
        `count changed to ${current} → parity is "${current % 2 === 0 ? 'even' : 'odd'}"`,
      ]);
    });
  }

  increment(): void {
    this.count.update(c => c + 1);
  }

  decrement(): void {
    this.count.update(c => c - 1);
  }

  clearLog(): void {
    this.log.set([]);
  }

  readonly sourceCode = `@Component({ ... })
export class EffectTimingDemo {
  readonly count = signal(0);
  readonly log = signal<string[]>([]);
  readonly parity = signal('even');

  constructor() {
    // In v19: no allowSignalWrites needed!
    effect(() => {
      const current = this.count();
      // Writing to signals inside effect is now
      // always allowed
      this.parity.set(
        current % 2 === 0 ? 'even' : 'odd'
      );
      this.log.update(entries => [
        ...entries,
        \`count changed to \${current}\`,
      ]);
    });
  }

  increment(): void {
    this.count.update(c => c + 1);
  }
}`;

  readonly comparisonCode = `// BEFORE (Angular 18) — required opt-in flag
effect(() => {
  this.parity.set(
    this.count() % 2 === 0 ? 'even' : 'odd'
  );
}, { allowSignalWrites: true }); // ← required!

// AFTER (Angular 19) — just works
effect(() => {
  this.parity.set(
    this.count() % 2 === 0 ? 'even' : 'odd'
  );
}); // ← no options needed!`;
}
