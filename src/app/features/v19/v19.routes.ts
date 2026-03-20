import { Routes } from '@angular/router';

export const V19_ROUTES: Routes = [
  {
    path: 'linked-signal',
    loadComponent: () => import('./linked-signal/linked-signal').then(m => m.LinkedSignalDemo),
  },
  {
    path: 'resource-api',
    loadComponent: () => import('./resource-api/resource-api').then(m => m.ResourceApiDemo),
  },
  {
    path: 'after-render-effect',
    loadComponent: () =>
      import('./after-render-effect/after-render-effect').then(m => m.AfterRenderEffectDemo),
  },
  {
    path: 'standalone-default',
    loadComponent: () =>
      import('./standalone-default/standalone-default').then(m => m.StandaloneDefaultDemo),
  },
  {
    path: 'provide-app-initializer',
    loadComponent: () =>
      import('./provide-app-initializer/provide-app-initializer').then(
        m => m.ProvideAppInitializerDemo
      ),
  },
  {
    path: 'router-outlet-data',
    loadComponent: () =>
      import('./router-outlet-data/router-outlet-data').then(m => m.RouterOutletDataDemo),
  },
  {
    path: 'incremental-hydration',
    loadComponent: () =>
      import('./incremental-hydration/incremental-hydration').then(m => m.IncrementalHydrationDemo),
  },
  {
    path: 'hybrid-rendering',
    loadComponent: () =>
      import('./hybrid-rendering/hybrid-rendering').then(m => m.HybridRenderingDemo),
  },
  {
    path: 'typeof-in-templates',
    loadComponent: () =>
      import('./typeof-in-templates/typeof-in-templates').then(m => m.TypeofInTemplatesDemo),
  },
  {
    path: 'let-syntax',
    loadComponent: () => import('./let-syntax/let-syntax').then(m => m.LetSyntaxDemo),
  },
  {
    path: 'effect-timing',
    loadComponent: () => import('./effect-timing/effect-timing').then(m => m.EffectTimingDemo),
  },
  {
    path: 'zoneless-dev-preview',
    loadComponent: () =>
      import('./zoneless-dev-preview/zoneless-dev-preview').then(m => m.ZonelessDevPreviewDemo),
  },
];
