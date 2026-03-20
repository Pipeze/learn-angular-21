import { Component, signal, OnDestroy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-zoneless-default-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Zoneless by Default"
      version="v21"
      docsUrl="https://angular.dev/guide/zoneless"
    >
      <div explanation>
        <p>
          Angular 21 made <strong>zoneless change detection the default</strong> for new
          projects. <code>Zone.js</code> is no longer included. New projects use
          <code>provideZonelessChangeDetection()</code> automatically — or rather, they
          simply don't need Zone.js at all. <strong>This app itself is zoneless!</strong>
        </p>
        <p>
          Signals drive all change detection. When a signal's value changes, Angular knows
          exactly which components need to update — no more monkey-patching of browser APIs,
          no more unnecessary change detection cycles.
        </p>
        <p>
          <strong>Before (v20):</strong> Zone.js was still included by default.
          <code>provideExperimentalZonelessChangeDetection()</code> was opt-in.<br>
          <strong>After (v21):</strong> Zoneless is the default. Zone.js is not in
          <code>package.json</code>. Signals handle everything.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Proof: No Zone.js"
          subtitle="This very project has no zone.js dependency"
        >
          <div class="proof-grid">
            <div class="proof-card">
              <mat-icon>inventory_2</mat-icon>
              <div>
                <strong>package.json</strong>
                <span class="proof-detail">No <code>zone.js</code> in dependencies</span>
              </div>
              <mat-chip-set>
                <mat-chip highlighted>Zoneless</mat-chip>
              </mat-chip-set>
            </div>
            <div class="proof-card">
              <mat-icon>settings</mat-icon>
              <div>
                <strong>app.config.ts</strong>
                <span class="proof-detail">No <code>provideZoneChangeDetection()</code></span>
              </div>
              <mat-chip-set>
                <mat-chip highlighted>Signal-based</mat-chip>
              </mat-chip-set>
            </div>
            <div class="proof-card">
              <mat-icon>speed</mat-icon>
              <div>
                <strong>Bundle Size</strong>
                <span class="proof-detail">~45 KB saved by removing Zone.js</span>
              </div>
              <mat-chip-set>
                <mat-chip highlighted>Smaller</mat-chip>
              </mat-chip-set>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card
          title="Signal-driven Timer"
          subtitle="Change detection works without Zone.js — powered by signals"
        >
          <div class="timer-display" data-testid="timer-display">
            <div class="timer-value">
              <mat-icon>timer</mat-icon>
              <span class="timer-number">{{ elapsedSeconds() }}</span>
              <span class="timer-label">seconds</span>
            </div>
            <div class="timer-ticks">
              Total ticks: <strong>{{ tickCount() }}</strong>
            </div>
          </div>

          <div class="button-row">
            <button
              mat-flat-button
              (click)="startTimer()"
              [disabled]="timerRunning()"
              data-testid="start-timer"
            >
              <mat-icon>play_arrow</mat-icon>
              Start
            </button>
            <button
              mat-flat-button
              (click)="stopTimer()"
              [disabled]="!timerRunning()"
              data-testid="stop-timer"
            >
              <mat-icon>stop</mat-icon>
              Stop
            </button>
            <button
              mat-stroked-button
              (click)="resetTimer()"
              data-testid="reset-timer"
            >
              <mat-icon>replay</mat-icon>
              Reset
            </button>
          </div>

          <div class="explanation-box">
            <mat-icon>info</mat-icon>
            <p>
              This timer uses <code>setInterval()</code> + <code>signal.update()</code>.
              In a Zone.js app, <code>setInterval</code> would be monkey-patched to
              trigger change detection. Here, <strong>the signal update itself</strong>
              tells Angular exactly what changed — no patching needed.
            </p>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="app.config.ts (this project)" [code]="appConfigCode" />
        <app-code-viewer label="package.json dependencies (this project)" [code]="packageJsonCode" />
        <app-code-viewer label="Timer Component (signal-driven)" [code]="timerCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Zone.js removed</strong> from new Angular 21 projects by default</li>
          <li>Signals drive change detection — <code>signal.set()</code> / <code>signal.update()</code> triggers updates</li>
          <li><strong>Better performance</strong> — no monkey-patching of browser APIs (<code>setTimeout</code>, <code>Promise</code>, etc.)</li>
          <li><strong>Smaller bundle</strong> — ~45 KB saved by removing Zone.js</li>
          <li>Migration path available for existing apps via <code>provideZoneChangeDetection()</code></li>
          <li>This app is living proof — it runs entirely without Zone.js</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .proof-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .proof-card {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px;
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface-container-low);
    }
    .proof-card mat-icon:first-child {
      color: var(--mat-sys-primary);
      font-size: 28px;
      width: 28px;
      height: 28px;
    }
    .proof-card > div {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .proof-detail {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
    }
    .timer-display {
      text-align: center;
      padding: 32px;
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      border: 1px solid var(--mat-sys-outline-variant);
      margin-bottom: 16px;
    }
    .timer-value {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }
    .timer-value mat-icon {
      font-size: 36px;
      width: 36px;
      height: 36px;
      color: var(--mat-sys-primary);
    }
    .timer-number {
      font-size: 64px;
      font-weight: 300;
      font-family: monospace;
      color: var(--mat-sys-on-surface);
      line-height: 1;
    }
    .timer-label {
      font-size: 16px;
      color: var(--mat-sys-on-surface-variant);
      align-self: flex-end;
      padding-bottom: 8px;
    }
    .timer-ticks {
      margin-top: 8px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .button-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 16px;
    }
    .explanation-box {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 16px;
      border-radius: 8px;
      background: var(--mat-sys-surface-container);
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .explanation-box mat-icon {
      color: var(--mat-sys-primary);
      margin-top: 2px;
    }
    .explanation-box p {
      margin: 0;
      font-size: 14px;
      line-height: 1.6;
    }
  `,
})
export class ZonelessDefaultDemo implements OnDestroy {
  readonly elapsedSeconds = signal(0);
  readonly tickCount = signal(0);
  readonly timerRunning = signal(false);

  private intervalId: ReturnType<typeof setInterval> | null = null;

  startTimer(): void {
    if (this.timerRunning()) return;
    this.timerRunning.set(true);
    this.intervalId = setInterval(() => {
      // Signal update triggers change detection — no Zone.js needed!
      this.elapsedSeconds.update(s => s + 1);
      this.tickCount.update(t => t + 1);
    }, 1000);
  }

  stopTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.timerRunning.set(false);
  }

  resetTimer(): void {
    this.stopTimer();
    this.elapsedSeconds.set(0);
    this.tickCount.set(0);
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  readonly appConfigCode = `// app.config.ts — Angular 21 (this project!)
// Notice: NO provideZoneChangeDetection()
// Zoneless is the default — no configuration needed.

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideAnimationsAsync(),
    provideHttpClient(),
    // No Zone.js provider — zoneless by default!
  ],
};`;

  readonly packageJsonCode = `// package.json dependencies — NO zone.js!
{
  "dependencies": {
    "@angular/animations": "^21.2.5",
    "@angular/cdk": "^21.2.3",
    "@angular/common": "^21.1.0",
    "@angular/compiler": "^21.1.0",
    "@angular/core": "^21.1.0",
    "@angular/forms": "^21.1.0",
    "@angular/material": "^21.2.3",
    "@angular/platform-browser": "^21.1.0",
    "@angular/router": "^21.1.0",
    "rxjs": "~7.8.0",
    "tslib": "^2.3.0"
    // zone.js is GONE — not listed anywhere!
  }
}`;

  readonly timerCode = `// Signal-driven timer — works without Zone.js
export class ZonelessTimerDemo {
  readonly elapsedSeconds = signal(0);
  readonly timerRunning = signal(false);
  private intervalId: ReturnType<typeof setInterval> | null = null;

  startTimer(): void {
    this.timerRunning.set(true);
    this.intervalId = setInterval(() => {
      // This signal update tells Angular to re-render
      // No Zone.js patching of setInterval needed!
      this.elapsedSeconds.update(s => s + 1);
    }, 1000);
  }

  stopTimer(): void {
    clearInterval(this.intervalId!);
    this.timerRunning.set(false);
  }
}

// In the template:
// {{ elapsedSeconds() }}
// Angular knows to update because the signal changed.`;
}
