import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface HydrationPhase {
  version: string;
  status: 'dev-preview' | 'stable';
  label: string;
  details: string[];
}

@Component({
  selector: 'app-incremental-hydration-stable-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Incremental Hydration (Stable)"
      version="v20"
      docsUrl="https://angular.dev/guide/incremental-hydration"
    >
      <div explanation>
        <p>
          Angular 20 graduated <strong>incremental hydration</strong> from developer preview
          to <strong>stable</strong>. The feature, introduced in v19, allows
          <code>&#64;defer</code> blocks to hydrate independently using triggers like
          <code>hydrate on viewport</code>, <code>hydrate on interaction</code>, and more.
        </p>
        <p>
          In v20, incremental hydration is production-ready with improved performance
          and <strong>event replay</strong> -- user interactions that happen during hydration
          are captured and replayed after hydration completes, so no clicks are lost.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Evolution Timeline" subtitle="From developer preview to stable">
          <div class="timeline">
            @for (phase of phases; track phase.version) {
              <div class="phase-card" [class.stable]="phase.status === 'stable'">
                <div class="phase-header">
                  <mat-chip-set>
                    <mat-chip [highlighted]="phase.status === 'stable'">
                      {{ phase.version }}
                    </mat-chip>
                  </mat-chip-set>
                  <span class="phase-status" [class]="phase.status">{{ phase.label }}</span>
                </div>
                <ul class="phase-details">
                  @for (detail of phase.details; track detail) {
                    <li>{{ detail }}</li>
                  }
                </ul>
              </div>
              @if (!$last) {
                <div class="timeline-arrow">
                  <mat-icon>arrow_downward</mat-icon>
                </div>
              }
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Event Replay" subtitle="No lost interactions during hydration">
          <div class="event-replay-demo">
            <p class="demo-note">
              Event replay is a key improvement in v20. When a user clicks a server-rendered
              button before hydration completes, Angular captures the event and replays it
              once the component is hydrated.
            </p>

            <div class="replay-flow">
              <div class="replay-step" [class.active]="replayStep() >= 1" (click)="advanceReplay()">
                <mat-icon>cloud_queue</mat-icon>
                <strong>Server-Rendered</strong>
                <p>HTML is visible but not yet interactive</p>
              </div>
              <div class="replay-connector" [class.active]="replayStep() >= 2">
                <mat-icon>arrow_forward</mat-icon>
              </div>
              <div class="replay-step" [class.active]="replayStep() >= 2" (click)="advanceReplay()">
                <mat-icon>ads_click</mat-icon>
                <strong>User Clicks</strong>
                <p>Event is captured and queued</p>
              </div>
              <div class="replay-connector" [class.active]="replayStep() >= 3">
                <mat-icon>arrow_forward</mat-icon>
              </div>
              <div class="replay-step" [class.active]="replayStep() >= 3" (click)="advanceReplay()">
                <mat-icon>flash_on</mat-icon>
                <strong>Hydration Complete</strong>
                <p>Queued events are replayed</p>
              </div>
            </div>

            <div class="replay-actions">
              <button mat-stroked-button (click)="resetReplay()" data-testid="reset-replay">
                <mat-icon>restart_alt</mat-icon>
                Reset Flow
              </button>
              <button mat-flat-button (click)="advanceReplay()" data-testid="advance-replay"
                [disabled]="replayStep() >= 3">
                <mat-icon>skip_next</mat-icon>
                Next Step
              </button>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Hydration Triggers" subtitle="Same syntax as v19 -- now production-ready">
          <app-code-viewer label="Viewport trigger" [code]="viewportCode" />
          <app-code-viewer label="Interaction trigger" [code]="interactionCode" />
          <app-code-viewer label="Hover trigger" [code]="hoverCode" />
          <app-code-viewer label="Idle trigger" [code]="idleCode" />
          <app-code-viewer label="Timer trigger" [code]="timerCode" />
          <app-code-viewer label="Never trigger" [code]="neverCode" />
        </app-demo-card>

        <app-demo-card title="Enabling Incremental Hydration" subtitle="Required setup">
          <app-code-viewer label="App config" [code]="setupCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Incremental Hydration (Stable) — Full Example" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li>Graduated from <strong>developer preview</strong> (v19) to <strong>stable</strong> (v20)</li>
          <li>Production-ready with improved performance and reliability</li>
          <li><strong>Event replay</strong> captures user interactions during hydration and replays them after</li>
          <li>Same <code>&#64;defer</code> syntax as v19 -- no code changes needed to upgrade</li>
          <li>Triggers: <code>viewport</code>, <code>interaction</code>, <code>hover</code>, <code>idle</code>, <code>timer</code>, <code>never</code></li>
          <li>Requires SSR setup with <code>provideClientHydration(withIncrementalHydration())</code></li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .timeline {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 8px 0;
    }
    .phase-card {
      width: 100%;
      max-width: 500px;
      padding: 20px;
      border-radius: 12px;
      border: 2px dashed var(--mat-sys-outline);
      background: var(--mat-sys-surface-container);
      transition: all 0.3s ease;
    }
    .phase-card.stable {
      border: 2px solid var(--mat-sys-primary);
      background: var(--mat-sys-primary-container);
    }
    .phase-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    .phase-status {
      font-weight: 600;
      font-size: 14px;
      padding: 2px 10px;
      border-radius: 4px;
    }
    .phase-status.dev-preview {
      background: var(--mat-sys-tertiary-container);
      color: var(--mat-sys-on-tertiary-container);
    }
    .phase-status.stable {
      background: var(--mat-sys-primary);
      color: var(--mat-sys-on-primary);
    }
    .phase-details {
      margin: 0;
      padding-left: 20px;
    }
    .phase-details li {
      font-size: 14px;
      margin-bottom: 4px;
      color: var(--mat-sys-on-surface);
    }
    .timeline-arrow {
      color: var(--mat-sys-on-surface-variant);
    }
    .demo-note {
      color: var(--mat-sys-on-surface-variant);
      font-style: italic;
      margin-bottom: 20px;
    }
    .event-replay-demo {
      padding: 8px 0;
    }
    .replay-flow {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 20px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .replay-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      padding: 20px;
      border-radius: 12px;
      border: 2px dashed var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface-container);
      text-align: center;
      min-width: 160px;
      opacity: 0.5;
      transition: all 0.3s ease;
      cursor: pointer;
    }
    .replay-step.active {
      opacity: 1;
      border: 2px solid var(--mat-sys-primary);
      background: var(--mat-sys-primary-container);
    }
    .replay-step mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: var(--mat-sys-primary);
    }
    .replay-step p {
      margin: 0;
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
    }
    .replay-connector {
      color: var(--mat-sys-outline-variant);
      transition: color 0.3s ease;
    }
    .replay-connector.active {
      color: var(--mat-sys-primary);
    }
    .replay-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .replay-flow {
        flex-direction: column;
      }
      .replay-connector {
        transform: rotate(90deg);
      }
    }
  `,
})
export class IncrementalHydrationStableDemo {
  readonly phases: HydrationPhase[] = [
    {
      version: 'Angular 19',
      status: 'dev-preview',
      label: 'Developer Preview',
      details: [
        'Introduced @defer blocks with hydrate triggers',
        'Supported viewport, interaction, hover, idle, timer, never',
        'Required withIncrementalHydration() in app config',
        'Marked as experimental -- not recommended for production',
      ],
    },
    {
      version: 'Angular 20',
      status: 'stable',
      label: 'Stable',
      details: [
        'Graduated to stable -- production-ready',
        'Added event replay during hydration',
        'Improved performance and memory usage',
        'Same syntax -- no code changes needed from v19',
      ],
    },
  ];

  readonly replayStep = signal(0);

  advanceReplay(): void {
    if (this.replayStep() < 3) {
      this.replayStep.update(s => s + 1);
    }
  }

  resetReplay(): void {
    this.replayStep.set(0);
  }

  readonly viewportCode = `<!-- Hydrate when the block scrolls into view -->
@defer (hydrate on viewport) {
  <app-comments [postId]="postId" />
} @placeholder {
  <p>Loading comments...</p>
}`;

  readonly interactionCode = `<!-- Hydrate when user clicks or focuses -->
@defer (hydrate on interaction) {
  <app-like-button [itemId]="itemId" />
}`;

  readonly hoverCode = `<!-- Hydrate when user hovers -->
@defer (hydrate on hover) {
  <app-tooltip-widget />
}`;

  readonly idleCode = `<!-- Hydrate when browser is idle -->
@defer (hydrate on idle) {
  <app-analytics-tracker />
}`;

  readonly timerCode = `<!-- Hydrate after 5 seconds -->
@defer (hydrate on timer(5s)) {
  <app-delayed-widget />
}`;

  readonly neverCode = `<!-- Never hydrate -- stays as static HTML forever -->
@defer (hydrate never) {
  <app-static-footer />
}`;

  readonly setupCode = `// app.config.ts — enable incremental hydration
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(
      withIncrementalHydration()  // <-- enable the feature
    ),
    // ... other providers
  ],
};`;

  readonly sourceCode = `// Incremental Hydration — Stable in Angular 20
// app.config.ts
import { provideClientHydration, withIncrementalHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(
      withIncrementalHydration()
    ),
  ],
};

// In your component templates (requires SSR):

// 1. Hydrate when visible in viewport
@defer (hydrate on viewport) {
  <app-comments [postId]="postId" />
} @placeholder {
  <p>Loading comments...</p>
}

// 2. Hydrate on user interaction (click, focus)
// Events during hydration are captured and REPLAYED!
@defer (hydrate on interaction) {
  <app-like-button [itemId]="itemId" />
}

// 3. Hydrate on hover
@defer (hydrate on hover) {
  <app-tooltip />
}

// 4. Hydrate when browser is idle
@defer (hydrate on idle) {
  <app-analytics />
}

// 5. Hydrate after a timer
@defer (hydrate on timer(5s)) {
  <app-delayed-widget />
}

// 6. Never hydrate -- stays as server-rendered HTML
@defer (hydrate never) {
  <app-static-content />
}

// Event Replay (new in v20):
// If a user clicks a button before hydration completes,
// the click event is captured. Once hydration finishes,
// the event is replayed so no interactions are lost.`;
}
