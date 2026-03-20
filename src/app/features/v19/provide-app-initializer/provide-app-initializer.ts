import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-provide-app-initializer-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatDividerModule,
  ],
  template: `
    <app-feature-page
      title="provideAppInitializer()"
      version="v19"
      docsUrl="https://angular.dev/api/core/provideAppInitializer"
    >
      <div explanation>
        <p>
          Angular 19 replaces the verbose <code>APP_INITIALIZER</code> multi-provider pattern
          with a simpler <code>provideAppInitializer()</code> function. Instead of the
          cumbersome <code>{{ '{' }} provide: APP_INITIALIZER, useFactory: ..., multi: true {{ '}' }}</code>,
          you just call <code>provideAppInitializer(() => {{ '{' }}...{{ '}' }})</code>.
        </p>
        <p>
          The new API is cleaner, supports <code>inject()</code> inside the callback, and can
          return a <code>Promise</code> for async initialization. Similar helpers exist:
          <code>provideEnvironmentInitializer()</code> and <code>providePlatformInitializer()</code>.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Before vs. After" subtitle="Compare the old APP_INITIALIZER pattern with the new function">
          <div class="comparison">
            <div class="comparison-column">
              <h3 class="column-header">
                <mat-icon class="old-icon">history</mat-icon>
                Angular 18 (verbose)
              </h3>
              <app-code-viewer label="v18 — APP_INITIALIZER" [code]="v18Code" />
            </div>

            <mat-divider [vertical]="true" class="vertical-divider" />

            <div class="comparison-column">
              <h3 class="column-header">
                <mat-icon class="new-icon">auto_awesome</mat-icon>
                Angular 19 (clean)
              </h3>
              <app-code-viewer label="v19 — provideAppInitializer()" [code]="v19Code" />
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Async Initialization" subtitle="Return a Promise for async setup">
          <app-code-viewer label="Async Example" [code]="asyncCode" />
          <p class="hint">
            When the callback returns a <code>Promise</code>, Angular waits for it to resolve
            before bootstrapping the app.
          </p>
        </app-demo-card>

        <app-demo-card title="Related Initializers" subtitle="Other new initializer functions in v19">
          <app-code-viewer label="Environment & Platform Initializers" [code]="relatedCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Before (v18)" [code]="v18Code" />
        <app-code-viewer label="After (v19)" [code]="v19Code" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Cleaner initialization</strong> — no more provider object boilerplate</li>
          <li>No more <code>multi: true</code> confusion — each call adds one initializer</li>
          <li>Works with <code>inject()</code> — access services directly inside the callback</li>
          <li>Can return a <code>Promise</code> for async initialization (e.g., loading config)</li>
          <li>Related: <code>provideEnvironmentInitializer()</code> for lazy-loaded environments</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .comparison {
      display: flex;
      gap: 24px;
      align-items: stretch;
    }
    .comparison-column {
      flex: 1;
      min-width: 0;
    }
    .vertical-divider {
      align-self: stretch;
    }
    .column-header {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 500;
      margin: 0 0 12px;
    }
    .old-icon { color: var(--mat-sys-on-surface-variant); }
    .new-icon { color: var(--mat-sys-primary); }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-top: 8px;
    }

    @media (max-width: 768px) {
      .comparison {
        flex-direction: column;
      }
      .vertical-divider { display: none; }
    }
  `,
})
export class ProvideAppInitializerDemo {
  readonly v18Code = `// Angular 18 — verbose APP_INITIALIZER pattern
import { APP_INITIALIZER } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: (configService: ConfigService) => {
        return () => configService.load();
      },
      deps: [ConfigService],
      multi: true,   // easy to forget!
    },
    {
      provide: APP_INITIALIZER,
      useFactory: (analytics: AnalyticsService) => {
        return () => analytics.init();
      },
      deps: [AnalyticsService],
      multi: true,   // must repeat for each initializer
    },
  ],
};`;

  readonly v19Code = `// Angular 19 — clean provideAppInitializer()
import { provideAppInitializer, inject } from '@angular/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(() => {
      const config = inject(ConfigService);
      return config.load();
    }),
    provideAppInitializer(() => {
      const analytics = inject(AnalyticsService);
      return analytics.init();
    }),
  ],
};`;

  readonly asyncCode = `// Async initialization — load config before app starts
provideAppInitializer(async () => {
  const http = inject(HttpClient);
  const config = inject(ConfigService);

  const data = await firstValueFrom(
    http.get<AppConfig>('/api/config')
  );
  config.setConfig(data);

  console.log('App config loaded, ready to bootstrap!');
})`;

  readonly relatedCode = `// provideEnvironmentInitializer — runs in lazy-loaded envs
// Useful for feature modules that need setup
export const featureRoutes: Routes = [{
  path: '',
  providers: [
    provideEnvironmentInitializer(() => {
      const service = inject(FeatureService);
      service.register();
    }),
  ],
  children: [/* ... */],
}];

// providePlatformInitializer — runs once at platform level
// Rarely needed, but available for advanced scenarios
bootstrapApplication(AppComponent, {
  providers: [
    providePlatformInitializer(() => {
      console.log('Platform initialized');
    }),
  ],
});`;
}
