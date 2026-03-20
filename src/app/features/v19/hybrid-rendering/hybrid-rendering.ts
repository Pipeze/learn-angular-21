import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface RouteConfig {
  path: string;
  renderMode: string;
  reason: string;
  icon: string;
}

@Component({
  selector: 'app-hybrid-rendering-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="Hybrid Rendering / Server Routes"
      version="v19"
      docsUrl="https://angular.dev/guide/hybrid-rendering"
    >
      <div explanation>
        <p>
          Angular 19 introduced <strong>route-level rendering configuration</strong> via
          <code>ServerRoute</code> in <code>app.routes.server.ts</code>. Each route can specify
          its rendering mode: <code>RenderMode.Server</code> (SSR),
          <code>RenderMode.Client</code> (CSR), or <code>RenderMode.Prerender</code> (SSG).
        </p>
        <p>
          This replaces the <strong>all-or-nothing SSR approach</strong>. You can now mix and match
          rendering strategies per route -- prerender your marketing pages, server-render
          personalized dashboards, and client-render admin panels, all in one app.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Route Rendering Modes"
          subtitle="Conceptual demo -- visual reference of how routes are configured"
        >
          <div class="route-table">
            <div class="table-header">
              <span class="col-path">Route</span>
              <span class="col-mode">Render Mode</span>
              <span class="col-reason">Reason</span>
            </div>
            @for (route of routes; track route.path) {
              <div class="table-row" [attr.data-testid]="'route-' + route.path">
                <span class="col-path">
                  <mat-icon class="route-icon">{{ route.icon }}</mat-icon>
                  <code>/{{ route.path }}</code>
                </span>
                <span class="col-mode">
                  <mat-chip-set>
                    <mat-chip
                      [class.mode-server]="route.renderMode === 'Server'"
                      [class.mode-client]="route.renderMode === 'Client'"
                      [class.mode-prerender]="route.renderMode === 'Prerender'"
                    >
                      {{ route.renderMode }}
                    </mat-chip>
                  </mat-chip-set>
                </span>
                <span class="col-reason">{{ route.reason }}</span>
              </div>
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Render Mode Comparison">
          <div class="mode-cards">
            <div class="mode-card server">
              <h3><mat-icon>dns</mat-icon> RenderMode.Server (SSR)</h3>
              <p>HTML generated on each request by the server. Best for personalized or dynamic content.</p>
              <ul>
                <li>Fresh data on every request</li>
                <li>Good for SEO + personalization</li>
                <li>Higher server load</li>
              </ul>
            </div>
            <div class="mode-card client">
              <h3><mat-icon>devices</mat-icon> RenderMode.Client (CSR)</h3>
              <p>App renders entirely in the browser. Best for authenticated dashboards or admin tools.</p>
              <ul>
                <li>No server rendering needed</li>
                <li>Full interactivity immediately</li>
                <li>Not ideal for SEO</li>
              </ul>
            </div>
            <div class="mode-card prerender">
              <h3><mat-icon>inventory</mat-icon> RenderMode.Prerender (SSG)</h3>
              <p>HTML generated at build time. Best for static or rarely-changing pages.</p>
              <ul>
                <li>Fastest load times</li>
                <li>No server at runtime</li>
                <li>Stale until next build</li>
              </ul>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Configuration File">
          <app-code-viewer label="app.routes.server.ts" [code]="serverRoutesCode" />
        </app-demo-card>

        <app-demo-card title="Dynamic Prerender Params">
          <app-code-viewer label="getPrerenderParams Example" [code]="prerenderParamsCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Full Server Routes Config" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Per-route rendering control</strong> -- no more all-or-nothing SSR</li>
          <li>Three modes: <code>RenderMode.Server</code>, <code>RenderMode.Client</code>, <code>RenderMode.Prerender</code></li>
          <li>Configured in <code>app.routes.server.ts</code> with a <code>ServerRoute[]</code> array</li>
          <li>Use <code>**</code> wildcard as a catch-all for unmatched routes</li>
          <li><code>Prerender</code> supports <code>getPrerenderParams</code> for dynamic routes like <code>/product/:id</code></li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .route-table {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 16px;
    }

    .table-header {
      display: grid;
      grid-template-columns: 1fr 140px 2fr;
      gap: 16px;
      padding: 12px 16px;
      background: var(--mat-sys-surface-container-high);
      font-weight: 500;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .table-row {
      display: grid;
      grid-template-columns: 1fr 140px 2fr;
      gap: 16px;
      padding: 12px 16px;
      align-items: center;
      border-top: 1px solid var(--mat-sys-outline-variant);
    }

    .col-path {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .route-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: var(--mat-sys-on-surface-variant);
    }

    .col-reason {
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }

    .mode-server { --mat-chip-label-text-color: #1565c0; }
    .mode-client { --mat-chip-label-text-color: #e65100; }
    .mode-prerender { --mat-chip-label-text-color: #2e7d32; }

    .mode-cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 16px;
    }

    .mode-card {
      padding: 20px;
      border-radius: 12px;
      border: 1px solid var(--mat-sys-outline-variant);
    }

    .mode-card h3 {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0 0 12px;
      font-size: 16px;
    }

    .mode-card p {
      font-size: 14px;
      margin: 0 0 12px;
      color: var(--mat-sys-on-surface-variant);
    }

    .mode-card ul {
      margin: 0;
      padding-left: 20px;
      font-size: 14px;
    }

    .mode-card ul li {
      margin-bottom: 4px;
    }

    .mode-card.server { border-left: 4px solid #1565c0; }
    .mode-card.client { border-left: 4px solid #e65100; }
    .mode-card.prerender { border-left: 4px solid #2e7d32; }
  `,
})
export class HybridRenderingDemo {
  readonly routes: RouteConfig[] = [
    {
      path: '',
      renderMode: 'Prerender',
      reason: 'Homepage is static -- best served as pre-built HTML for fastest load.',
      icon: 'home',
    },
    {
      path: 'about',
      renderMode: 'Prerender',
      reason: 'Marketing page with rarely changing content.',
      icon: 'info',
    },
    {
      path: 'product/:id',
      renderMode: 'Prerender',
      reason: 'Product pages are pre-built at deploy time using getPrerenderParams.',
      icon: 'inventory_2',
    },
    {
      path: 'dashboard',
      renderMode: 'Server',
      reason: 'Personalized user dashboard -- needs fresh data on each request.',
      icon: 'dashboard',
    },
    {
      path: 'search',
      renderMode: 'Server',
      reason: 'Search results depend on query params and need real-time data.',
      icon: 'search',
    },
    {
      path: 'admin',
      renderMode: 'Client',
      reason: 'Admin panel is authenticated-only -- no SEO needed.',
      icon: 'admin_panel_settings',
    },
    {
      path: '**',
      renderMode: 'Server',
      reason: 'Catch-all for any unmatched routes -- server-renders a 404 page.',
      icon: 'public',
    },
  ];

  readonly serverRoutesCode = `// app.routes.server.ts
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'about', renderMode: RenderMode.Prerender },
  {
    path: 'product/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      // Return all product IDs to prerender at build time
      return [{ id: '1' }, { id: '2' }, { id: '3' }];
    },
  },
  { path: 'dashboard', renderMode: RenderMode.Server },
  { path: 'search', renderMode: RenderMode.Server },
  { path: 'admin', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Server },
];`;

  readonly prerenderParamsCode = `// Dynamic prerender: generate pages for each product at build time
{
  path: 'product/:id',
  renderMode: RenderMode.Prerender,
  async getPrerenderParams() {
    // Could fetch from a CMS or database
    const products = await fetch('https://api.example.com/products')
      .then(res => res.json());

    // Return an array of param objects
    return products.map((p: { id: string }) => ({ id: p.id }));
    // Generates: /product/1, /product/2, /product/3, etc.
  },
}`;

  readonly sourceCode = `// app.routes.server.ts
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Static pages -- prerender at build time (SSG)
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'about', renderMode: RenderMode.Prerender },

  // Dynamic prerender with params
  {
    path: 'product/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return [{ id: '1' }, { id: '2' }, { id: '3' }];
    },
  },

  // Server-rendered on each request (SSR)
  { path: 'dashboard', renderMode: RenderMode.Server },
  { path: 'search', renderMode: RenderMode.Server },

  // Client-only rendering (CSR)
  { path: 'admin', renderMode: RenderMode.Client },

  // Catch-all wildcard
  { path: '**', renderMode: RenderMode.Server },
];

// Then in app.config.server.ts:
import { provideServerRoutesConfig } from '@angular/ssr';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRoutesConfig(serverRoutes),
  ],
};`;
}
