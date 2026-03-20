export interface NavItem {
  label: string;
  route: string;
  version: 'v19' | 'v20' | 'v21';
}

export interface NavGroup {
  label: string;
  version: 'v19' | 'v20' | 'v21';
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Angular 19',
    version: 'v19',
    items: [
      { label: 'linkedSignal()', route: '/v19/linked-signal', version: 'v19' },
      { label: 'resource() & rxResource()', route: '/v19/resource-api', version: 'v19' },
      { label: 'afterRenderEffect()', route: '/v19/after-render-effect', version: 'v19' },
      { label: 'Standalone by Default', route: '/v19/standalone-default', version: 'v19' },
      { label: 'provideAppInitializer()', route: '/v19/provide-app-initializer', version: 'v19' },
      { label: 'routerOutletData', route: '/v19/router-outlet-data', version: 'v19' },
      { label: 'Incremental Hydration', route: '/v19/incremental-hydration', version: 'v19' },
      { label: 'Hybrid Rendering', route: '/v19/hybrid-rendering', version: 'v19' },
      { label: 'typeof in Templates', route: '/v19/typeof-in-templates', version: 'v19' },
      { label: '@let Syntax', route: '/v19/let-syntax', version: 'v19' },
      { label: 'Effect Timing', route: '/v19/effect-timing', version: 'v19' },
      { label: 'Zoneless CD (Dev Preview)', route: '/v19/zoneless-dev-preview', version: 'v19' },
    ],
  },
  {
    label: 'Angular 20',
    version: 'v20',
    items: [
      { label: 'effect() Stable', route: '/v20/effect-stable', version: 'v20' },
      { label: 'httpResource()', route: '/v20/http-resource', version: 'v20' },
      { label: 'streamResource()', route: '/v20/stream-resource', version: 'v20' },
      { label: 'Template Literals', route: '/v20/template-literals', version: 'v20' },
      { label: '**, in, void Operators', route: '/v20/exponentiation-in-void', version: 'v20' },
      { label: 'Dynamic Component Bindings', route: '/v20/dynamic-component-bindings', version: 'v20' },
      { label: 'Host Binding Type Check', route: '/v20/host-binding-typecheck', version: 'v20' },
      { label: 'Global Error Handling', route: '/v20/global-error-handling', version: 'v20' },
      { label: 'enableProfiling()', route: '/v20/enable-profiling', version: 'v20' },
      { label: 'markAllAsDirty()', route: '/v20/forms-mark-all-dirty', version: 'v20' },
      { label: 'Async redirectTo', route: '/v20/async-redirect', version: 'v20' },
      { label: 'Vitest (Experimental)', route: '/v20/vitest-experimental', version: 'v20' },
      { label: 'New Style Guide', route: '/v20/style-guide-overhaul', version: 'v20' },
      { label: 'Incremental Hydration (Stable)', route: '/v20/incremental-hydration-stable', version: 'v20' },
    ],
  },
  {
    label: 'Angular 21',
    version: 'v21',
    items: [
      { label: 'Signal Forms', route: '/v21/signal-forms', version: 'v21' },
      { label: '@angular/aria', route: '/v21/angular-aria', version: 'v21' },
      { label: 'Zoneless by Default', route: '/v21/zoneless-default', version: 'v21' },
      { label: 'Vitest (Stable)', route: '/v21/vitest-stable', version: 'v21' },
      { label: 'RegExp in Templates', route: '/v21/regex-in-templates', version: 'v21' },
      { label: '@switch Fallthrough', route: '/v21/switch-fallthrough', version: 'v21' },
      { label: 'Spread in Templates', route: '/v21/spread-in-templates', version: 'v21' },
      { label: 'Arrow Functions in Templates', route: '/v21/arrow-fn-templates', version: 'v21' },
      { label: 'instanceof in Templates', route: '/v21/instanceof-templates', version: 'v21' },
      { label: 'Exhaustive @switch', route: '/v21/exhaustive-switch', version: 'v21' },
      { label: 'ResourceSnapshot API', route: '/v21/resource-snapshot', version: 'v21' },
      { label: 'provideStabilityDebugging()', route: '/v21/stability-debugging', version: 'v21' },
    ],
  },
];
