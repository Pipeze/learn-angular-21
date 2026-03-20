import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface PolicyItem {
  name: string;
  active: boolean;
  priority: number;
  category: string;
}

@Component({
  selector: 'app-arrow-fn-templates-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule, MatSlideToggleModule,
  ],
  template: `
    <app-feature-page title="Arrow Functions in Templates" version="v21">
      <div explanation>
        <p>
          Angular 21 allows <strong>arrow functions</strong> (lambda expressions) directly in
          template expressions. You can write <code>items().filter(i => i.active)</code> or
          <code>(x) => x * 2</code> right in your bindings.
        </p>
        <p>
          This eliminates the need for many component methods that were just simple transforms.
          No more creating trivial <code>get</code> accessors or <code>computed()</code> signals
          for one-line filter/map/sort operations.
        </p>
      </div>

      <div demo>
        <app-demo-card title="All Policies" subtitle="Toggle active state to see filters update in real time">
          <div class="policy-grid">
            @for (item of items(); track item.name) {
              <div class="policy-row">
                <mat-slide-toggle
                  [checked]="item.active"
                  (change)="toggleActive(item.name)"
                  data-testid="toggle"
                >
                  {{ item.name }}
                </mat-slide-toggle>
                <mat-chip-set>
                  <mat-chip>Priority: {{ item.priority }}</mat-chip>
                  <mat-chip [highlighted]="item.active">{{ item.active ? 'Active' : 'Inactive' }}</mat-chip>
                  <mat-chip>{{ item.category }}</mat-chip>
                </mat-chip-set>
              </div>
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Filter with Arrow Function" subtitle="items().filter(item => item.active)">
          <p class="expression"><code>items().filter(item => item.active)</code></p>
          <div class="result-section">
            @for (item of items().filter(item => item.active); track item.name) {
              <mat-chip highlighted>{{ item.name }}</mat-chip>
            } @empty {
              <p class="empty-msg">No active policies. Toggle some on above.</p>
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Map with Arrow Function" subtitle="items().map(item => item.name)">
          <p class="expression"><code>items().map(item => item.name)</code></p>
          <div class="result-section">
            <p class="result-text">{{ items().map(item => item.name).join(', ') }}</p>
          </div>
        </app-demo-card>

        <app-demo-card title="Sort with Arrow Function" subtitle="[...items()].sort((a, b) => a.name.localeCompare(b.name))">
          <p class="expression"><code>[...items()].sort((a, b) => a.name.localeCompare(b.name))</code></p>
          <div class="result-section">
            @for (item of [...items()].sort((a, b) => a.name.localeCompare(b.name)); track item.name) {
              <mat-chip>{{ item.name }}</mat-chip>
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Sort by Priority" subtitle="[...items()].sort((a, b) => a.priority - b.priority)">
          <p class="expression"><code>[...items()].sort((a, b) => a.priority - b.priority)</code></p>
          <div class="result-section">
            @for (item of [...items()].sort((a, b) => a.priority - b.priority); track item.name) {
              <mat-chip>{{ item.name }} ({{ item.priority }})</mat-chip>
            }
          </div>
        </app-demo-card>

        <app-demo-card title="Chained: Filter + Sort + Map" subtitle="Active items sorted by priority, names only">
          <p class="expression">
            <code>items().filter(i => i.active).sort((a, b) => a.priority - b.priority).map(i => i.name)</code>
          </p>
          <div class="result-section">
            <p class="result-text">
              {{ items().filter(i => i.active).sort((a, b) => a.priority - b.priority).map(i => i.name).join(' > ') || 'No active policies' }}
            </p>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Arrow Functions in Templates" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Lambda expressions</strong> work directly in Angular template expressions</li>
          <li>Use <code>filter()</code>, <code>map()</code>, <code>sort()</code> inline in templates</li>
          <li>No more trivial component methods for simple data transforms</li>
          <li>Works seamlessly with signals: <code>items().filter(i => i.active)</code></li>
          <li>Chaining works too: <code>items().filter(...).sort(...).map(...)</code></li>
          <li>Keep templates readable -- move complex logic to the component class</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .policy-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 8px;
    }
    .policy-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 8px 12px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      flex-wrap: wrap;
    }
    .expression {
      margin: 0 0 12px;
      font-size: 14px;
    }
    .result-section {
      padding: 16px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .result-text {
      margin: 0;
      font-size: 15px;
      font-weight: 500;
    }
    .empty-msg {
      margin: 0;
      color: var(--mat-sys-on-surface-variant);
      font-style: italic;
    }
    code {
      background: var(--mat-sys-surface-container-high);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
  `,
})
export class ArrowFnTemplatesDemo {
  readonly items = signal<PolicyItem[]>([
    { name: 'Homeowners', active: true, priority: 2, category: 'Property' },
    { name: 'Auto Liability', active: true, priority: 1, category: 'Vehicle' },
    { name: 'Term Life', active: false, priority: 3, category: 'Life' },
    { name: 'Umbrella', active: true, priority: 4, category: 'Liability' },
    { name: 'Pet Insurance', active: false, priority: 5, category: 'Specialty' },
    { name: 'Flood Coverage', active: true, priority: 3, category: 'Property' },
  ]);

  toggleActive(name: string): void {
    this.items.update(list =>
      list.map(item =>
        item.name === name ? { ...item, active: !item.active } : item
      )
    );
  }

  readonly sourceCode = `// Component class -- just data, no trivial helper methods
readonly items = signal<PolicyItem[]>([
  { name: 'Homeowners', active: true, priority: 2, category: 'Property' },
  { name: 'Auto Liability', active: true, priority: 1, category: 'Vehicle' },
  { name: 'Term Life', active: false, priority: 3, category: 'Life' },
]);

// Template -- arrow functions inline!

<!-- Filter: only active items -->
@for (item of items().filter(item => item.active); track item.name) {
  <mat-chip>{{ item.name }}</mat-chip>
}

<!-- Map: extract names -->
{{ items().map(item => item.name).join(', ') }}

<!-- Sort: alphabetical -->
@for (item of [...items()].sort((a, b) => a.name.localeCompare(b.name)); track item.name) {
  <mat-chip>{{ item.name }}</mat-chip>
}

<!-- Chained: filter + sort + map -->
{{ items()
    .filter(i => i.active)
    .sort((a, b) => a.priority - b.priority)
    .map(i => i.name)
    .join(' > ') }}`;
}
