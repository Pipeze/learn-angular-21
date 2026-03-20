import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-spread-in-templates-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page title="Spread Operator in Templates" version="v21">
      <div explanation>
        <p>
          Angular 21 allows the <strong>spread operator</strong> (<code>...</code>) directly in
          template expressions. You can spread arrays in function calls, spread objects, and use it
          in array literals — all directly in the template without helper methods in your component
          class.
        </p>
        <p>
          Previously, expressions like <code>[...a, ...b]</code> were not supported in Angular
          templates. You had to create a component method or <code>computed()</code> signal to
          combine arrays. Now the template parser understands the spread syntax natively.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Spreading Arrays in Templates" subtitle="Combine arrays directly in the template using [...]">
          <div class="list-section">
            <h3>Base Items</h3>
            <mat-chip-set>
              @for (item of baseItems(); track item) {
                <mat-chip>{{ item }}</mat-chip>
              }
            </mat-chip-set>
          </div>

          <div class="list-section">
            <h3>Extra Items</h3>
            <mat-chip-set>
              @for (item of extraItems(); track item) {
                <mat-chip>{{ item }}</mat-chip>
              }
            </mat-chip-set>
          </div>

          <div class="list-section result-section">
            <h3>Combined: <code>[...baseItems(), ...extraItems()]</code></h3>
            <mat-chip-set>
              @for (item of [...baseItems(), ...extraItems()]; track $index) {
                <mat-chip highlighted>{{ item }}</mat-chip>
              }
            </mat-chip-set>
            <p class="count-label">
              Total: {{ [...baseItems(), ...extraItems()].length }} items
            </p>
          </div>

          <div class="controls">
            <button mat-stroked-button (click)="addBaseItem()" data-testid="add-base">
              <mat-icon>add</mat-icon> Add Base Item
            </button>
            <button mat-stroked-button (click)="addExtraItem()" data-testid="add-extra">
              <mat-icon>add</mat-icon> Add Extra Item
            </button>
            <button mat-stroked-button (click)="removeLastBase()" [disabled]="baseItems().length === 0" data-testid="remove-base">
              <mat-icon>remove</mat-icon> Remove Base Item
            </button>
            <button mat-stroked-button (click)="removeLastExtra()" [disabled]="extraItems().length === 0" data-testid="remove-extra">
              <mat-icon>remove</mat-icon> Remove Extra Item
            </button>
            <button mat-flat-button (click)="reset()" data-testid="reset">
              <mat-icon>restart_alt</mat-icon> Reset
            </button>
          </div>
        </app-demo-card>

        <app-demo-card title="Spread in Function Calls" subtitle="Use spread to pass array elements as function arguments">
          <div class="list-section">
            <h3>Numbers: {{ numbers() }}</h3>
            <p class="result">
              <code>Math.max(...numbers())</code> = <strong>{{ Math.max(...numbers()) }}</strong>
            </p>
            <p class="result">
              <code>Math.min(...numbers())</code> = <strong>{{ Math.min(...numbers()) }}</strong>
            </p>
          </div>

          <div class="controls">
            <button mat-stroked-button (click)="addNumber()" data-testid="add-number">
              <mat-icon>add</mat-icon> Add Random Number
            </button>
            <button mat-stroked-button (click)="resetNumbers()" data-testid="reset-numbers">
              <mat-icon>restart_alt</mat-icon> Reset Numbers
            </button>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Spread in Array Literals" [code]="spreadArraySource" />
        <app-code-viewer label="Spread in Function Calls" [code]="spreadFnSource" />
      </div>

      <div takeaways>
        <ul>
          <li>The <strong>spread operator</strong> (<code>...</code>) now works directly in Angular template expressions</li>
          <li>Combine arrays inline: <code>[...arrayA(), ...arrayB()]</code></li>
          <li>Spread in function calls: <code>Math.max(...numbers())</code></li>
          <li>Object spread: <code>{{ '{' }}...baseConfig, key: value{{ '}' }}</code></li>
          <li>No more helper methods or <code>computed()</code> signals just to combine arrays</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .list-section {
      margin-bottom: 16px;
    }
    .list-section h3 {
      margin: 0 0 8px;
      font-size: 14px;
      font-weight: 500;
      color: var(--mat-sys-on-surface-variant);
    }
    .result-section {
      padding: 16px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
    }
    .count-label {
      margin: 8px 0 0;
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
    }
    .controls {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      flex-wrap: wrap;
    }
    .result {
      margin: 4px 0;
      font-size: 15px;
    }
    code {
      background: var(--mat-sys-surface-container-high);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
  `,
})
export class SpreadInTemplatesDemo {
  protected readonly Math = Math;

  private baseCounter = 0;
  private extraCounter = 0;

  readonly baseItems = signal<string[]>(['Home', 'Auto', 'Life']);
  readonly extraItems = signal<string[]>(['Umbrella', 'Pet']);
  readonly numbers = signal<number[]>([12, 5, 28, 3, 19]);

  addBaseItem(): void {
    this.baseCounter++;
    this.baseItems.update(items => [...items, `Base-${this.baseCounter}`]);
  }

  addExtraItem(): void {
    this.extraCounter++;
    this.extraItems.update(items => [...items, `Extra-${this.extraCounter}`]);
  }

  removeLastBase(): void {
    this.baseItems.update(items => items.slice(0, -1));
  }

  removeLastExtra(): void {
    this.extraItems.update(items => items.slice(0, -1));
  }

  reset(): void {
    this.baseItems.set(['Home', 'Auto', 'Life']);
    this.extraItems.set(['Umbrella', 'Pet']);
    this.baseCounter = 0;
    this.extraCounter = 0;
  }

  addNumber(): void {
    const rand = Math.floor(Math.random() * 100) + 1;
    this.numbers.update(nums => [...nums, rand]);
  }

  resetNumbers(): void {
    this.numbers.set([12, 5, 28, 3, 19]);
  }

  readonly spreadArraySource = `<!-- Spreading arrays in template expressions -->
<h3>Base Items</h3>
@for (item of baseItems(); track item) {
  <mat-chip>{{ item }}</mat-chip>
}

<h3>Combined with spread</h3>
@for (item of [...baseItems(), ...extraItems()]; track $index) {
  <mat-chip highlighted>{{ item }}</mat-chip>
}

<p>Total: {{ [...baseItems(), ...extraItems()].length }} items</p>`;

  readonly spreadFnSource = `<!-- Spread in function calls -->
readonly numbers = signal<number[]>([12, 5, 28, 3, 19]);

<!-- In the template: -->
<p>Max: {{ Math.max(...numbers()) }}</p>
<p>Min: {{ Math.min(...numbers()) }}</p>

<!-- Object spread (conceptual): -->
<my-comp [config]="{...baseConfig(), override: true}" />`;
}
