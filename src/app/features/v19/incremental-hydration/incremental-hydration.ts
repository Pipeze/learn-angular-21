import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface HydrationBlock {
  name: string;
  trigger: string;
  status: 'server-rendered' | 'hydrated';
  description: string;
}

@Component({
  selector: 'app-incremental-hydration-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatCardModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Incremental Hydration"
      version="v19"
      docsUrl="https://angular.dev/guide/incremental-hydration"
    >
      <div explanation>
        <p>
          Angular 19 introduced <strong>incremental hydration</strong> in developer preview.
          With SSR, you can use <code>&#64;defer</code> blocks with <code>hydrate on</code> triggers
          (like <code>hydrate on viewport</code>, <code>hydrate on interaction</code>,
          <code>hydrate on hover</code>) to selectively hydrate parts of the page.
        </p>
        <p>
          Non-visible deferred blocks stay <strong>server-rendered HTML</strong> and only hydrate
          when their trigger condition is met. This dramatically reduces the initial JavaScript
          payload and speeds up Time to Interactive (TTI).
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Hydration Trigger Types"
          subtitle="Conceptual demo - SSR not available in this app"
        >
          <p class="demo-note">
            Since this app runs client-side only, we simulate the concept below.
            Click the blocks to toggle their hydration state.
          </p>

          <div class="blocks-grid">
            @for (block of blocks(); track block.name) {
              <div
                class="hydration-block"
                [class.hydrated]="block.status === 'hydrated'"
                [class.server-rendered]="block.status === 'server-rendered'"
                (click)="toggleBlock(block.name)"
                role="button"
                tabindex="0"
                [attr.data-testid]="'block-' + block.name"
              >
                <div class="block-header">
                  <mat-icon>{{ block.status === 'hydrated' ? 'flash_on' : 'cloud_queue' }}</mat-icon>
                  <span class="block-name">{{ block.name }}</span>
                </div>
                <div class="block-trigger">
                  <code>{{ block.trigger }}</code>
                </div>
                <div class="block-status">
                  <mat-chip-set>
                    <mat-chip [highlighted]="block.status === 'hydrated'">
                      {{ block.status === 'hydrated' ? 'Hydrated' : 'Server-Rendered' }}
                    </mat-chip>
                  </mat-chip-set>
                </div>
                <p class="block-desc">{{ block.description }}</p>
              </div>
            }
          </div>

          <div class="actions">
            <button mat-stroked-button (click)="resetAll()" data-testid="reset-all">
              <mat-icon>restart_alt</mat-icon>
              Reset All to Server-Rendered
            </button>
            <button mat-flat-button (click)="hydrateAll()" data-testid="hydrate-all">
              <mat-icon>flash_on</mat-icon>
              Hydrate All
            </button>
          </div>
        </app-demo-card>

        <app-demo-card title="Trigger Syntax Examples">
          <app-code-viewer label="Viewport Trigger" [code]="viewportExample" />
          <app-code-viewer label="Interaction Trigger" [code]="interactionExample" />
          <app-code-viewer label="Hover Trigger" [code]="hoverExample" />
          <app-code-viewer label="Idle Trigger" [code]="idleExample" />
          <app-code-viewer label="Timer Trigger" [code]="timerExample" />
          <app-code-viewer label="Never Trigger" [code]="neverExample" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Incremental Hydration Syntax" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li>Works with <code>&#64;defer</code> blocks -- add <code>hydrate on &lt;trigger&gt;</code> to control hydration</li>
          <li>Trigger types: <code>viewport</code>, <code>interaction</code>, <code>hover</code>, <code>idle</code>, <code>timer</code>, <code>never</code></li>
          <li>Reduces initial JavaScript payload by keeping parts of the page as static HTML</li>
          <li>Graduated to <strong>stable</strong> in Angular 20</li>
          <li>Requires SSR setup (<code>&#64;angular/ssr</code>) to function -- client-only apps do not benefit</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .demo-note {
      color: var(--mat-sys-on-surface-variant);
      font-style: italic;
      margin-bottom: 24px;
    }

    .blocks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .hydration-block {
      padding: 16px;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      user-select: none;
    }

    .hydration-block.server-rendered {
      border: 2px dashed var(--mat-sys-outline);
      background: var(--mat-sys-surface-container);
      opacity: 0.8;
    }

    .hydration-block.hydrated {
      border: 2px solid var(--mat-sys-primary);
      background: var(--mat-sys-primary-container);
    }

    .hydration-block:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .block-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .block-name {
      font-weight: 500;
      font-size: 16px;
    }

    .block-trigger {
      margin-bottom: 8px;
    }

    .block-trigger code {
      font-size: 13px;
      padding: 2px 8px;
      border-radius: 4px;
      background: var(--mat-sys-surface-container-high);
    }

    .block-status {
      margin-bottom: 8px;
    }

    .block-desc {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
      margin: 0;
    }

    .actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
  `,
})
export class IncrementalHydrationDemo {
  private readonly initialBlocks: HydrationBlock[] = [
    {
      name: 'Hero Banner',
      trigger: '@defer (hydrate on viewport)',
      status: 'hydrated',
      description: 'Above the fold -- hydrated immediately when it enters the viewport.',
    },
    {
      name: 'Comments Section',
      trigger: '@defer (hydrate on viewport)',
      status: 'server-rendered',
      description: 'Below the fold -- stays server-rendered until the user scrolls to it.',
    },
    {
      name: 'Like Button',
      trigger: '@defer (hydrate on interaction)',
      status: 'server-rendered',
      description: 'Interactive widget -- hydrates only when the user clicks or focuses it.',
    },
    {
      name: 'Tooltip Widget',
      trigger: '@defer (hydrate on hover)',
      status: 'server-rendered',
      description: 'Hover-dependent -- hydrates when the user hovers over it.',
    },
    {
      name: 'Analytics Tracker',
      trigger: '@defer (hydrate on idle)',
      status: 'server-rendered',
      description: 'Low priority -- hydrates when the browser is idle.',
    },
    {
      name: 'Footer Ads',
      trigger: '@defer (hydrate never)',
      status: 'server-rendered',
      description: 'Static content -- never hydrated, stays as server-rendered HTML.',
    },
  ];

  readonly blocks = signal<HydrationBlock[]>(
    this.initialBlocks.map(b => ({ ...b }))
  );

  toggleBlock(name: string): void {
    this.blocks.update(blocks =>
      blocks.map(b =>
        b.name === name
          ? { ...b, status: b.status === 'hydrated' ? 'server-rendered' : 'hydrated' }
          : b
      )
    );
  }

  resetAll(): void {
    this.blocks.set(this.initialBlocks.map(b => ({ ...b, status: 'server-rendered' })));
  }

  hydrateAll(): void {
    this.blocks.set(this.initialBlocks.map(b => ({ ...b, status: 'hydrated' })));
  }

  readonly viewportExample = `<!-- Hydrate when the block scrolls into view -->
@defer (hydrate on viewport) {
  <app-comments [postId]="postId" />
}`;

  readonly interactionExample = `<!-- Hydrate when the user clicks or focuses -->
@defer (hydrate on interaction) {
  <app-like-button [itemId]="itemId" />
}`;

  readonly hoverExample = `<!-- Hydrate when the user hovers -->
@defer (hydrate on hover) {
  <app-tooltip-widget />
}`;

  readonly idleExample = `<!-- Hydrate when the browser is idle -->
@defer (hydrate on idle) {
  <app-analytics-tracker />
}`;

  readonly timerExample = `<!-- Hydrate after 5 seconds -->
@defer (hydrate on timer(5s)) {
  <app-delayed-widget />
}`;

  readonly neverExample = `<!-- Never hydrate -- stays as static HTML -->
@defer (hydrate never) {
  <app-static-footer />
}`;

  readonly sourceCode = `// In a component template (requires SSR):

// Hydrate when visible in viewport
@defer (hydrate on viewport) {
  <app-comments [postId]="postId" />
} @placeholder {
  <p>Loading comments...</p>
}

// Hydrate on user interaction (click, focus)
@defer (hydrate on interaction) {
  <app-like-button [itemId]="itemId" />
}

// Hydrate on hover
@defer (hydrate on hover) {
  <app-tooltip />
}

// Hydrate when browser is idle
@defer (hydrate on idle) {
  <app-analytics />
}

// Hydrate after a timer
@defer (hydrate on timer(5s)) {
  <app-delayed-widget />
}

// Never hydrate -- stays as server-rendered HTML
@defer (hydrate never) {
  <app-static-content />
}`;
}
