import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-async-redirect-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatDividerModule,
  ],
  template: `
    <app-feature-page
      title="Async redirectTo"
      version="v20"
      docsUrl="https://angular.dev/guide/routing"
    >
      <div explanation>
        <p>
          Angular 20 allows <code>redirectTo</code> in route configs to be a
          <strong>function that returns a Promise or Observable</strong>. This enables
          dynamic redirects based on async conditions -- like checking auth status or
          feature flags before deciding where to redirect.
        </p>
        <p>
          <strong>Before (v18):</strong> You needed a redirect-only guard
          (<code>canActivate</code>) that returned a <code>UrlTree</code> to achieve
          dynamic redirects.<br>
          <strong>After (v20):</strong> <code>redirectTo</code> itself can be an async
          function receiving <code>ActivatedRouteSnapshot</code>, returning a string,
          <code>Promise&lt;string&gt;</code>, or <code>Observable&lt;string&gt;</code>.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Before vs. After" subtitle="Compare the old guard-based redirect with the new async redirectTo">
          <div class="comparison">
            <div class="comparison-column">
              <h3 class="column-header">
                <mat-icon class="old-icon">history</mat-icon>
                Angular 18 (Guard-based redirect)
              </h3>
              <app-code-viewer label="v18 — canActivate Guard" [code]="v18GuardCode" />
              <app-code-viewer label="v18 — Route Config" [code]="v18RouteCode" />
            </div>

            <mat-divider [vertical]="true" class="vertical-divider" />

            <div class="comparison-column">
              <h3 class="column-header">
                <mat-icon class="new-icon">auto_awesome</mat-icon>
                Angular 20 (Async redirectTo)
              </h3>
              <app-code-viewer label="v20 — Route Config" [code]="v20RouteCode" />
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Use Cases" subtitle="When async redirectTo shines">
          <div class="use-cases">
            <div class="use-case">
              <mat-icon>lock</mat-icon>
              <div>
                <strong>Auth-based routing</strong>
                <p>Redirect to <code>/login</code> or <code>/dashboard</code> based on an async auth check.</p>
              </div>
            </div>
            <div class="use-case">
              <mat-icon>flag</mat-icon>
              <div>
                <strong>Feature flags</strong>
                <p>Fetch feature flags from API, redirect to the appropriate experience.</p>
              </div>
            </div>
            <div class="use-case">
              <mat-icon>person</mat-icon>
              <div>
                <strong>Role-based redirects</strong>
                <p>Redirect admins to <code>/admin</code> and users to <code>/home</code> based on profile.</p>
              </div>
            </div>
            <div class="use-case">
              <mat-icon>language</mat-icon>
              <div>
                <strong>Locale detection</strong>
                <p>Detect user locale from a service, redirect to the right localized path.</p>
              </div>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Return Types" subtitle="What the redirectTo function can return">
          <app-code-viewer label="String (sync)" [code]="returnStringCode" />
          <app-code-viewer label="Promise (async)" [code]="returnPromiseCode" />
          <app-code-viewer label="Observable (reactive)" [code]="returnObservableCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Async redirectTo Route Config" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>redirectTo</code> can now be a <strong>function</strong>, not just a static string</li>
          <li>Returns <code>string</code>, <code>Promise&lt;string&gt;</code>, or <code>Observable&lt;string&gt;</code></li>
          <li>Receives <code>ActivatedRouteSnapshot</code> as a parameter for route-aware logic</li>
          <li>Replaces the pattern of using redirect-only <code>canActivate</code> guards</li>
          <li>Results in cleaner, more readable route configurations</li>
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
    .use-cases {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 16px;
    }
    .use-case {
      display: flex;
      gap: 12px;
      padding: 16px;
      border-radius: 12px;
      background: var(--mat-sys-surface-container);
      border: 1px solid var(--mat-sys-outline-variant);
    }
    .use-case mat-icon {
      color: var(--mat-sys-primary);
      margin-top: 2px;
    }
    .use-case p {
      margin: 4px 0 0;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }

    @media (max-width: 768px) {
      .comparison {
        flex-direction: column;
      }
      .vertical-divider { display: none; }
    }
  `,
})
export class AsyncRedirectDemo {
  readonly v18GuardCode = `// Angular 18 — redirect-only guard
const authRedirectGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const isLoggedIn = await auth.checkSession();

  if (isLoggedIn) {
    return router.createUrlTree(['/dashboard']);
  }
  return router.createUrlTree(['/login']);
};`;

  readonly v18RouteCode = `// Angular 18 — route config with guard
{
  path: '',
  canActivate: [authRedirectGuard],
  component: EmptyComponent, // needed as placeholder
}`;

  readonly v20RouteCode = `// Angular 20 — async redirectTo function
{
  path: '',
  redirectTo: async (route) => {
    const auth = inject(AuthService);
    const isLoggedIn = await auth.checkSession();
    return isLoggedIn ? '/dashboard' : '/login';
  },
}`;

  readonly returnStringCode = `// Sync string — same as classic redirectTo
{
  path: 'old-page',
  redirectTo: (route) => '/new-page',
}`;

  readonly returnPromiseCode = `// Async with Promise
{
  path: '',
  redirectTo: async (route) => {
    const flags = inject(FeatureFlagService);
    const variant = await flags.getVariant('homepage');
    return variant === 'new' ? '/home-v2' : '/home';
  },
}`;

  readonly returnObservableCode = `// Reactive with Observable
{
  path: '',
  redirectTo: (route) => {
    const auth = inject(AuthService);
    return auth.role$.pipe(
      map(role => role === 'admin' ? '/admin' : '/home'),
      first(),
    );
  },
}`;

  readonly sourceCode = `// Angular 20 — async redirectTo in route config
import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const routes: Routes = [
  {
    path: '',
    // redirectTo is now a function!
    // It receives ActivatedRouteSnapshot and can return:
    //   - string
    //   - Promise<string>
    //   - Observable<string>
    redirectTo: async (route: ActivatedRouteSnapshot) => {
      const auth = inject(AuthService);
      const isLoggedIn = await auth.checkSession();
      return isLoggedIn ? '/dashboard' : '/login';
    },
  },
  {
    path: 'feature',
    redirectTo: (route) => {
      const flags = inject(FeatureFlagService);
      // Observable-based redirect
      return flags.isEnabled('new-feature').pipe(
        map(enabled => enabled ? '/feature-v2' : '/feature-v1'),
        first(),
      );
    },
  },
  { path: 'dashboard', loadComponent: () => import('./dashboard') },
  { path: 'login', loadComponent: () => import('./login') },
];`;
}
