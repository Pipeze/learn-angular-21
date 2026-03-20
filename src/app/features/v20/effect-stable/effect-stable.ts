import { Component, signal, effect, computed } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-effect-stable-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="effect() Stable"
      version="v20"
      docsUrl="https://angular.dev/guide/signals#effects"
    >
      <div explanation>
        <p>
          In Angular 20, the <code>effect()</code> API <strong>graduated to stable</strong>.
          The <code>forceRoot</code> option was removed — effects now automatically run at the
          appropriate level. Effects are the primary way to perform side effects in response to
          signal changes.
        </p>
        <p>
          <strong>Before (v19):</strong> <code>effect()</code> was in developer preview and
          required <code>{{ '{' }} forceRoot: true {{ '}' }}</code> in certain contexts.<br>
          <strong>After (v20):</strong> <code>effect()</code> is stable with no extra options needed.
          It runs during change detection and can write to signals freely.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Theme Preference with effect()" subtitle="Toggle theme and watch the effect persist to localStorage">
          <div class="theme-controls">
            <button
              mat-flat-button
              (click)="toggleTheme()"
              data-testid="toggle-theme"
            >
              <mat-icon>{{ isDarkMode() ? 'light_mode' : 'dark_mode' }}</mat-icon>
              Switch to {{ isDarkMode() ? 'Light' : 'Dark' }} Mode
            </button>

            <mat-chip-set>
              <mat-chip highlighted>
                Current: {{ isDarkMode() ? 'Dark' : 'Light' }}
              </mat-chip>
            </mat-chip-set>
          </div>

          <div class="theme-preview" [class.dark]="isDarkMode()" data-testid="theme-preview">
            <mat-icon>{{ isDarkMode() ? 'dark_mode' : 'light_mode' }}</mat-icon>
            <span>{{ isDarkMode() ? 'Dark' : 'Light' }} Mode Active</span>
          </div>

          <div class="effect-log" data-testid="effect-log">
            <h4>Effect Log ({{ effectLog().length }} runs)</h4>
            <div class="log-entries">
              @for (entry of effectLog(); track $index) {
                <div class="log-entry">
                  <span class="log-time">{{ entry.time }}</span>
                  <span class="log-message">{{ entry.message }}</span>
                </div>
              }
              @empty {
                <p class="hint">Toggle the theme to see the effect run.</p>
              }
            </div>
          </div>

          <button
            mat-stroked-button
            (click)="clearLog()"
            data-testid="clear-log"
          >
            <mat-icon>delete_sweep</mat-icon>
            Clear Log
          </button>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="effect() Usage" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>effect()</code> is <strong>stable in Angular 20</strong> — no longer developer preview</li>
          <li>The <code>forceRoot</code> option was removed — effects auto-run at the right level</li>
          <li>Runs during change detection when tracked signals change</li>
          <li>Can write to signals freely inside the callback</li>
          <li>The primary side-effect mechanism for reacting to signal changes</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .theme-controls {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }
    .theme-preview {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px;
      border-radius: 12px;
      margin-bottom: 16px;
      background: var(--mat-sys-surface-container-low);
      border: 1px solid var(--mat-sys-outline-variant);
      font-size: 18px;
      font-weight: 500;
      transition: all 0.3s ease;
    }
    .theme-preview.dark {
      background: #1e1e2e;
      color: #cdd6f4;
      border-color: #585b70;
    }
    .theme-preview mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }
    .effect-log {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 16px;
      max-height: 200px;
      overflow-y: auto;
    }
    .effect-log h4 {
      margin: 0 0 12px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .log-entry {
      display: flex;
      gap: 12px;
      padding: 4px 0;
      font-family: monospace;
      font-size: 13px;
    }
    .log-time {
      color: var(--mat-sys-primary);
      white-space: nowrap;
    }
    .log-message {
      color: var(--mat-sys-on-surface);
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
    }
  `,
})
export class EffectStableDemo {
  readonly isDarkMode = signal(false);
  readonly effectLog = signal<{ time: string; message: string }[]>([]);
  readonly effectRunCount = computed(() => this.effectLog().length);

  constructor() {
    // Stable effect() in Angular 20 — no forceRoot needed
    effect(() => {
      const dark = this.isDarkMode();
      const key = 'theme-preference';
      const value = dark ? 'dark' : 'light';

      // Side effect: persist to localStorage
      try {
        localStorage.setItem(key, value);
      } catch {
        // SSR-safe: ignore if localStorage is unavailable
      }

      // Side effect: update the log (writing to a signal is allowed)
      const timestamp = new Date().toLocaleTimeString();
      this.effectLog.update(log => [
        ...log,
        { time: timestamp, message: `Persisted "${key}" = "${value}" to localStorage` },
      ]);
    });
  }

  toggleTheme(): void {
    this.isDarkMode.update(dark => !dark);
  }

  clearLog(): void {
    this.effectLog.set([]);
  }

  readonly sourceCode = `// Angular 20: effect() is stable — no forceRoot needed
readonly isDarkMode = signal(false);

constructor() {
  effect(() => {
    const dark = this.isDarkMode();
    const value = dark ? 'dark' : 'light';

    // Side effect: persist to localStorage
    localStorage.setItem('theme-preference', value);

    // Can write to other signals freely
    this.effectLog.update(log => [
      ...log,
      { time: new Date().toLocaleTimeString(), message: \`Saved "\${value}"\` },
    ]);
  });
}

// Toggle triggers the effect automatically
toggleTheme(): void {
  this.isDarkMode.update(dark => !dark);
}`;
}
