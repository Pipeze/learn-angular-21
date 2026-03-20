import { Component, signal, viewChild, ElementRef, afterRenderEffect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

const COLORS = ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#8E24AA', '#FF6D00'];

@Component({
  selector: 'app-after-render-effect-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="afterRenderEffect()"
      version="v19"
      docsUrl="https://angular.dev/api/core/afterRenderEffect"
    >
      <div explanation>
        <p>
          <code>afterRenderEffect()</code> runs a callback <strong>after the component has
          been rendered to the DOM</strong>. Unlike <code>effect()</code> which runs during
          change detection, <code>afterRenderEffect()</code> is guaranteed to execute after
          the DOM is updated.
        </p>
        <p>
          It replaces <code>AfterViewInit</code> + manual DOM manipulation patterns and
          supports phases: <code>earlyRead</code>, <code>read</code>, <code>write</code>,
          and <code>mixedReadWrite</code>.
        </p>
      </div>

      <div demo>
        <app-demo-card title="DOM Measurement After Render" subtitle="Watch the effect fire after each DOM update">
          <div class="controls">
            <button mat-flat-button (click)="cycleColor()" data-testid="change-color-button">
              <mat-icon>palette</mat-icon>
              Change Color
            </button>
            <button mat-stroked-button (click)="toggleSize()" data-testid="toggle-size-button">
              <mat-icon>aspect_ratio</mat-icon>
              Toggle Size
            </button>
          </div>

          <div
            #colorBox
            class="color-box"
            [style.background-color]="currentColor()"
            [style.width.px]="expanded() ? 320 : 160"
            [style.height.px]="expanded() ? 160 : 80"
            data-testid="color-box"
          >
            <span class="box-label">{{ currentColor() }}</span>
          </div>

          <div class="measurements" data-testid="measurements">
            <mat-chip-set>
              <mat-chip>
                <mat-icon matChipAvatar>autorenew</mat-icon>
                Effect fired: {{ effectCount() }} times
              </mat-chip>
              <mat-chip>
                <mat-icon matChipAvatar>straighten</mat-icon>
                Measured size: {{ measuredWidth() }} x {{ measuredHeight() }}px
              </mat-chip>
            </mat-chip-set>

            @if (computedBgColor()) {
              <p class="computed-style">
                <strong>Computed background:</strong>
                <code>{{ computedBgColor() }}</code>
              </p>
            }
          </div>

          <div class="log" data-testid="effect-log">
            <p class="log-title"><strong>Effect log (latest 5):</strong></p>
            @for (entry of recentLogs(); track $index) {
              <p class="log-entry">{{ entry }}</p>
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="afterRenderEffect Usage" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li>Runs <strong>after DOM updates</strong> — safe for DOM measurements and reads</li>
          <li>Replaces <code>AfterViewInit</code> + manual DOM manipulation patterns</li>
          <li>Supports phases: <code>earlyRead</code>, <code>read</code>, <code>write</code>, <code>mixedReadWrite</code></li>
          <li>Automatically tracks signal dependencies, just like <code>effect()</code></li>
          <li>Ideal for integrating third-party DOM libraries or measuring layout</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .controls {
      display: flex;
      gap: 12px;
      margin-bottom: 20px;
    }
    .color-box {
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: width 0.3s ease, height 0.3s ease, background-color 0.3s ease;
      margin-bottom: 20px;
    }
    .box-label {
      color: #fff;
      font-weight: 600;
      font-size: 14px;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
    }
    .measurements { margin-bottom: 16px; }
    .computed-style {
      margin-top: 8px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .log {
      padding: 12px 16px;
      border-radius: 8px;
      background: var(--mat-sys-surface-container-low);
      border: 1px solid var(--mat-sys-outline-variant);
      font-family: monospace;
      font-size: 13px;
    }
    .log-title { margin: 0 0 8px; }
    .log-entry {
      margin: 2px 0;
      color: var(--mat-sys-on-surface-variant);
    }
  `,
})
export class AfterRenderEffectDemo {
  readonly colorBox = viewChild.required<ElementRef<HTMLDivElement>>('colorBox');

  private colorIndex = 0;
  readonly currentColor = signal(COLORS[0]);
  readonly expanded = signal(false);

  readonly effectCount = signal(0);
  readonly measuredWidth = signal(0);
  readonly measuredHeight = signal(0);
  readonly computedBgColor = signal('');
  readonly logEntries = signal<string[]>([]);

  readonly recentLogs = signal<string[]>([]);

  constructor() {
    afterRenderEffect(() => {
      const el = this.colorBox().nativeElement;
      const rect = el.getBoundingClientRect();
      const computed = getComputedStyle(el);

      const count = this.effectCount() + 1;
      this.effectCount.set(count);
      this.measuredWidth.set(Math.round(rect.width));
      this.measuredHeight.set(Math.round(rect.height));
      this.computedBgColor.set(computed.backgroundColor);

      const timestamp = new Date().toLocaleTimeString();
      const entry = `#${count} [${timestamp}] bg=${computed.backgroundColor}, size=${Math.round(rect.width)}x${Math.round(rect.height)}`;
      const logs = [entry, ...this.logEntries()].slice(0, 5);
      this.logEntries.set(logs);
      this.recentLogs.set(logs);
    });
  }

  cycleColor(): void {
    this.colorIndex = (this.colorIndex + 1) % COLORS.length;
    this.currentColor.set(COLORS[this.colorIndex]);
  }

  toggleSize(): void {
    this.expanded.update((v) => !v);
  }

  readonly sourceCode = `// Get element reference via viewChild signal
readonly colorBox = viewChild.required<ElementRef>('colorBox');

readonly currentColor = signal('#4285F4');
readonly effectCount = signal(0);
readonly measuredWidth = signal(0);
readonly measuredHeight = signal(0);

constructor() {
  // Runs after every render where tracked signals changed
  afterRenderEffect(() => {
    const el = this.colorBox().nativeElement;
    const rect = el.getBoundingClientRect();
    const computed = getComputedStyle(el);

    // Safe to read DOM here — it's fully updated
    this.effectCount.set(this.effectCount() + 1);
    this.measuredWidth.set(Math.round(rect.width));
    this.measuredHeight.set(Math.round(rect.height));
  });
}

// With explicit phases:
// afterRenderEffect({
//   earlyRead: () => { /* read layout before browser paint */ },
//   write: () => { /* mutate DOM safely */ },
// });`;
}
