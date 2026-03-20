import { Component } from '@angular/core';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-router-outlet-data-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatChipsModule, MatIconModule,
  ],
  template: `
    <app-feature-page
      title="routerOutletData"
      version="v19"
      docsUrl="https://angular.dev/api/router/RouterOutlet#routerOutletData"
    >
      <div explanation>
        <p>
          Angular 19 adds a <code>routerOutletData</code> input on
          <code>&lt;router-outlet&gt;</code> that lets parent components
          <strong>pass data directly to routed child components</strong>.
          Children access this data via <code>inject(ROUTER_OUTLET_DATA)</code>,
          which returns a <strong>Signal</strong>.
        </p>
        <p>
          <strong>Before (v18):</strong> You needed a shared service or route
          <code>data</code> / <code>resolve</code> to communicate from a parent
          to a routed child.<br>
          <strong>After (v19):</strong> Simply bind data on the outlet and inject
          it in the child — no boilerplate services needed.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Parent Component"
          subtitle="Passes data through the router outlet"
        >
          <p>
            The parent binds a value to <code>[routerOutletData]</code>.
            This can be any expression — a signal, an object, a string, etc.
          </p>
          <app-code-viewer label="Parent Template" [code]="parentTemplateCode" />
        </app-demo-card>

        <app-demo-card
          title="Child Component"
          subtitle="Reads the data via injection"
        >
          <p>
            The child injects <code>ROUTER_OUTLET_DATA</code> to get a
            <strong>Signal</strong> containing the parent's data. It updates
            reactively when the parent changes the bound value.
          </p>
          <app-code-viewer label="Child Component" [code]="childComponentCode" />
        </app-demo-card>

        <app-demo-card
          title="How It Works"
          subtitle="Data flow diagram"
        >
          <div class="flow-diagram">
            <div class="flow-step">
              <mat-icon>account_box</mat-icon>
              <span>Parent Component</span>
            </div>
            <mat-icon class="flow-arrow">arrow_forward</mat-icon>
            <div class="flow-step">
              <mat-icon>router</mat-icon>
              <span>[routerOutletData]</span>
            </div>
            <mat-icon class="flow-arrow">arrow_forward</mat-icon>
            <div class="flow-step">
              <mat-icon>child_care</mat-icon>
              <span>inject(ROUTER_OUTLET_DATA)</span>
            </div>
          </div>
          <p class="hint">
            Since this feature requires actual routing, we show code examples
            above rather than a live interactive demo.
          </p>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Parent Component" [code]="parentSourceCode" />
        <app-code-viewer label="Child Component" [code]="childSourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li>
            <code>routerOutletData</code> enables <strong>direct parent-to-child
            data flow</strong> across router outlets
          </li>
          <li>
            The child receives a <strong>Signal</strong> via
            <code>inject(ROUTER_OUTLET_DATA)</code> — fully reactive
          </li>
          <li>
            Replaces shared service workarounds for parent-child communication
            through outlets
          </li>
          <li>
            Works seamlessly with <strong>lazy-loaded routes</strong> — the data
            is available as soon as the child is activated
          </li>
          <li>
            You can pass any value: primitives, objects, signals, or computed
            expressions
          </li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .flow-diagram {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 24px 16px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .flow-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 16px 24px;
      border-radius: 12px;
      background: var(--mat-sys-surface-container);
      border: 1px solid var(--mat-sys-outline-variant);
      font-size: 14px;
      font-weight: 500;
    }

    .flow-arrow {
      color: var(--mat-sys-primary);
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-top: 16px;
    }
  `,
})
export class RouterOutletDataDemo {
  readonly parentTemplateCode = `<!-- parent.component.html -->
<h2>Dashboard</h2>

<!-- Pass data directly to the routed child -->
<router-outlet [routerOutletData]="currentUser()" />`;

  readonly childComponentCode = `// child.component.ts
import { inject } from '@angular/core';
import { ROUTER_OUTLET_DATA } from '@angular/router';

@Component({ ... })
export class ProfilePage {
  // Returns a Signal<User> — updates reactively!
  private readonly outletData = inject(ROUTER_OUTLET_DATA);

  readonly userName = computed(
    () => this.outletData().name
  );
}`;

  readonly parentSourceCode = `// dashboard.component.ts
@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet],
  template: \`
    <h2>Dashboard</h2>

    <!-- Pass any expression to child routes -->
    <router-outlet
      [routerOutletData]="currentUser()" />
  \`,
})
export class DashboardComponent {
  readonly currentUser = signal({
    name: 'Alice',
    role: 'admin',
  });
}`;

  readonly childSourceCode = `// profile.component.ts
import { ROUTER_OUTLET_DATA } from '@angular/router';

@Component({
  selector: 'app-profile',
  template: \`
    <h3>Profile</h3>
    <p>Welcome, {{ userName() }}!</p>
    <p>Role: {{ userRole() }}</p>
  \`,
})
export class ProfileComponent {
  // Inject the data passed from the parent outlet
  private readonly data = inject<Signal<User>>(
    ROUTER_OUTLET_DATA
  );

  readonly userName = computed(() => this.data().name);
  readonly userRole = computed(() => this.data().role);
}`;
}
