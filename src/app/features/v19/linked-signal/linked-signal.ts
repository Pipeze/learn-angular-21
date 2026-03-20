import { Component, signal, linkedSignal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-linked-signal-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatFormFieldModule, MatSelectModule,
  ],
  template: `
    <app-feature-page
      title="linkedSignal()"
      version="v19"
      docsUrl="https://angular.dev/guide/signals/linked-signal"
    >
      <div explanation>
        <p>
          <code>linkedSignal()</code> creates a <strong>writable signal that auto-resets</strong>
          when a source signal changes. It computes an initial value from a source, but can be
          manually overridden. When the source changes again, it resets.
        </p>
        <p>
          <strong>Before (v18):</strong> You needed an <code>effect()</code> to reset a signal
          whenever a parent changed.<br>
          <strong>After (v19):</strong> <code>linkedSignal()</code> handles this declaratively.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Shipping Options" subtitle="Change the country to see the linked signal reset">
          <mat-form-field>
            <mat-label>Country</mat-label>
            <mat-select [value]="selectedCountry()" (selectionChange)="selectedCountry.set($event.value)">
              @for (country of countries; track country) {
                <mat-option [value]="country">{{ country }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <mat-form-field>
            <mat-label>Shipping (linked to country)</mat-label>
            <mat-select [value]="selectedShipping()" (selectionChange)="selectedShipping.set($event.value)">
              @for (option of shippingOptions(); track option) {
                <mat-option [value]="option">{{ option }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <p data-testid="shipping-value">
            <strong>Current selection:</strong> {{ selectedShipping() }}
          </p>
          <p class="hint">
            Select a shipping option, then change the country — the shipping resets automatically.
          </p>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Component" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>linkedSignal()</code> is a writable signal with a computed default</li>
          <li>When the source changes, the linked signal recomputes its value</li>
          <li>Users can still write to it — the override lasts until the next source change</li>
          <li>Replaces the "effect-to-reset" anti-pattern with declarative syntax</li>
          <li>Great for forms with dependent dropdowns or cascading filters</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    mat-form-field { display: block; max-width: 360px; margin-bottom: 8px; }
    .hint { color: var(--mat-sys-on-surface-variant); font-size: 14px; font-style: italic; }
  `,
})
export class LinkedSignalDemo {
  readonly countries = ['France', 'USA', 'Japan'];

  private readonly shippingByCountry: Record<string, string[]> = {
    France: ['Colissimo', 'Chronopost', 'Mondial Relay'],
    USA: ['USPS', 'FedEx', 'UPS'],
    Japan: ['Yamato', 'Sagawa', 'Japan Post'],
  };

  readonly selectedCountry = signal('France');

  readonly shippingOptions = linkedSignal(() => this.shippingByCountry[this.selectedCountry()]);

  readonly selectedShipping = linkedSignal(() => this.shippingOptions()[0]);

  readonly sourceCode = `readonly selectedCountry = signal('France');

// Recomputes when selectedCountry changes
readonly shippingOptions = linkedSignal(
  () => this.shippingByCountry[this.selectedCountry()]
);

// Resets to first option when shippingOptions changes
readonly selectedShipping = linkedSignal(
  () => this.shippingOptions()[0]
);

// User can still override it:
this.selectedShipping.set('FedEx');
// But when selectedCountry changes, it resets automatically.`;
}
