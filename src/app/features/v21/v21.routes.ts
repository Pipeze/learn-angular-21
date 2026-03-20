import { Routes } from '@angular/router';

export const V21_ROUTES: Routes = [
  {
    path: 'signal-forms',
    loadComponent: () => import('./signal-forms/signal-forms').then(m => m.SignalFormsDemo),
  },
  {
    path: 'angular-aria',
    loadComponent: () => import('./angular-aria/angular-aria').then(m => m.AngularAriaDemo),
  },
  {
    path: 'zoneless-default',
    loadComponent: () =>
      import('./zoneless-default/zoneless-default').then(m => m.ZonelessDefaultDemo),
  },
  {
    path: 'vitest-stable',
    loadComponent: () => import('./vitest-stable/vitest-stable').then(m => m.VitestStableDemo),
  },
  {
    path: 'regex-in-templates',
    loadComponent: () =>
      import('./regex-in-templates/regex-in-templates').then(m => m.RegexInTemplatesDemo),
  },
  {
    path: 'switch-fallthrough',
    loadComponent: () =>
      import('./switch-fallthrough/switch-fallthrough').then(m => m.SwitchFallthroughDemo),
  },
  {
    path: 'spread-in-templates',
    loadComponent: () =>
      import('./spread-in-templates/spread-in-templates').then(m => m.SpreadInTemplatesDemo),
  },
  {
    path: 'arrow-fn-templates',
    loadComponent: () =>
      import('./arrow-fn-templates/arrow-fn-templates').then(m => m.ArrowFnTemplatesDemo),
  },
  {
    path: 'instanceof-templates',
    loadComponent: () =>
      import('./instanceof-templates/instanceof-templates').then(m => m.InstanceofTemplatesDemo),
  },
  {
    path: 'exhaustive-switch',
    loadComponent: () =>
      import('./exhaustive-switch/exhaustive-switch').then(m => m.ExhaustiveSwitchDemo),
  },
  {
    path: 'resource-snapshot',
    loadComponent: () =>
      import('./resource-snapshot/resource-snapshot').then(m => m.ResourceSnapshotDemo),
  },
  {
    path: 'stability-debugging',
    loadComponent: () =>
      import('./stability-debugging/stability-debugging').then(m => m.StabilityDebuggingDemo),
  },
];
