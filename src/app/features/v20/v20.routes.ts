import { Routes } from '@angular/router';

export const V20_ROUTES: Routes = [
  {
    path: 'effect-stable',
    loadComponent: () => import('./effect-stable/effect-stable').then(m => m.EffectStableDemo),
  },
  {
    path: 'http-resource',
    loadComponent: () => import('./http-resource/http-resource').then(m => m.HttpResourceDemo),
  },
  {
    path: 'stream-resource',
    loadComponent: () =>
      import('./stream-resource/stream-resource').then(m => m.StreamResourceDemo),
  },
  {
    path: 'template-literals',
    loadComponent: () =>
      import('./template-literals/template-literals').then(m => m.TemplateLiteralsDemo),
  },
  {
    path: 'exponentiation-in-void',
    loadComponent: () =>
      import('./exponentiation-in-void/exponentiation-in-void').then(
        m => m.ExponentiationInVoidDemo
      ),
  },
  {
    path: 'dynamic-component-bindings',
    loadComponent: () =>
      import('./dynamic-component-bindings/dynamic-component-bindings').then(
        m => m.DynamicComponentBindingsDemo
      ),
  },
  {
    path: 'host-binding-typecheck',
    loadComponent: () =>
      import('./host-binding-typecheck/host-binding-typecheck').then(
        m => m.HostBindingTypecheckDemo
      ),
  },
  {
    path: 'global-error-handling',
    loadComponent: () =>
      import('./global-error-handling/global-error-handling').then(m => m.GlobalErrorHandlingDemo),
  },
  {
    path: 'enable-profiling',
    loadComponent: () =>
      import('./enable-profiling/enable-profiling').then(m => m.EnableProfilingDemo),
  },
  {
    path: 'forms-mark-all-dirty',
    loadComponent: () =>
      import('./forms-mark-all-dirty/forms-mark-all-dirty').then(m => m.FormsMarkAllDirtyDemo),
  },
  {
    path: 'async-redirect',
    loadComponent: () =>
      import('./async-redirect/async-redirect').then(m => m.AsyncRedirectDemo),
  },
  {
    path: 'vitest-experimental',
    loadComponent: () =>
      import('./vitest-experimental/vitest-experimental').then(m => m.VitestExperimentalDemo),
  },
  {
    path: 'style-guide-overhaul',
    loadComponent: () =>
      import('./style-guide-overhaul/style-guide-overhaul').then(m => m.StyleGuideOverhaulDemo),
  },
  {
    path: 'incremental-hydration-stable',
    loadComponent: () =>
      import('./incremental-hydration-stable/incremental-hydration-stable').then(
        m => m.IncrementalHydrationStableDemo
      ),
  },
];
