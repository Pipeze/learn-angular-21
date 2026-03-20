import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-angular-aria-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule, MatChipsModule, MatButtonModule,
  ],
  template: `
    <app-feature-page
      title="@angular/aria"
      version="v21"
      docsUrl="https://angular.dev/guide/accessibility/aria"
    >
      <div explanation>
        <p>
          Angular 21 introduced the <code>&#64;angular/aria</code> package — a set of
          <strong>headless, accessible UI directives</strong>. These provide ARIA patterns
          (like listbox, combobox, dialog) without any styling, letting you build fully
          accessible custom UIs. Think headless UI library, Angular-native.
        </p>
        <p>
          <strong>How it differs from Angular Material:</strong> Material provides both
          behavior <em>and</em> styling. <code>&#64;angular/aria</code> provides
          <em>only behavior</em> — ARIA roles, keyboard navigation, focus management — so
          you can bring your own design system.
        </p>
        <p>
          <strong>Before (v20):</strong> Build custom accessible components manually, managing
          <code>role</code>, <code>aria-activedescendant</code>, <code>tabindex</code>, and
          keyboard events yourself.<br>
          <strong>After (v21):</strong> Apply <code>cdkListbox</code>,
          <code>cdkCombobox</code>, or <code>cdkDialog</code> directives — ARIA is handled
          automatically.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Available Directives"
          subtitle="The @angular/aria package includes these headless primitives"
        >
          <div class="directive-grid">
            @for (directive of directives; track directive.name) {
              <div class="directive-card">
                <mat-icon>{{ directive.icon }}</mat-icon>
                <div class="directive-info">
                  <strong>{{ directive.name }}</strong>
                  <span>{{ directive.description }}</span>
                </div>
              </div>
            }
          </div>
        </app-demo-card>

        <app-demo-card
          title="Conceptual Listbox Demo"
          subtitle="Custom-styled listbox with full keyboard navigation and ARIA"
        >
          <p class="hint">
            This shows how <code>&#64;angular/aria</code> directives manage ARIA attributes
            automatically. The styling is entirely custom — the directives only add behavior.
          </p>
          <div class="custom-listbox" role="listbox" aria-label="Favorite framework">
            @for (option of listboxOptions; track option.id) {
              <div
                class="custom-option"
                role="option"
                [class.selected]="selectedOption() === option.id"
                [attr.aria-selected]="selectedOption() === option.id"
                (click)="selectedOption.set(option.id)"
                (keydown.enter)="selectedOption.set(option.id)"
                (keydown.space)="selectedOption.set(option.id)"
                tabindex="0"
              >
                <mat-icon class="check-icon">
                  {{ selectedOption() === option.id ? 'check_circle' : 'radio_button_unchecked' }}
                </mat-icon>
                <div>
                  <strong>{{ option.label }}</strong>
                  <span class="option-hint">{{ option.hint }}</span>
                </div>
              </div>
            }
          </div>
          <p class="selection-result" data-testid="listbox-selection">
            <strong>Selected:</strong>
            {{ getSelectedLabel() }}
          </p>
          <p class="hint">
            With <code>&#64;angular/aria</code>, the <code>role</code>,
            <code>aria-selected</code>, <code>tabindex</code>, and keyboard handlers
            would all be managed automatically by the <code>cdkListbox</code> directive.
          </p>
        </app-demo-card>

        <app-demo-card
          title="Material vs @angular/aria"
          subtitle="Side-by-side comparison"
        >
          <div class="comparison-grid">
            <div class="comparison-col">
              <h4>Angular Material</h4>
              <ul>
                <li>Provides behavior + styling</li>
                <li>Material Design 3 look and feel</li>
                <li>Ready-to-use components</li>
                <li>Opinionated visual design</li>
              </ul>
            </div>
            <div class="comparison-col">
              <h4>&#64;angular/aria</h4>
              <ul>
                <li>Provides behavior only</li>
                <li>No styling at all — bring your own</li>
                <li>Headless primitives</li>
                <li>Design-system agnostic</li>
              </ul>
            </div>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Listbox with @angular/aria" [code]="listboxCode" />
        <app-code-viewer label="Combobox with @angular/aria" [code]="comboboxCode" />
        <app-code-viewer label="Dialog with @angular/aria" [code]="dialogCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Headless accessible UI primitives</strong> — ARIA patterns without any styling</li>
          <li>Bring your own design system — <code>&#64;angular/aria</code> handles only behavior</li>
          <li>Built-in ARIA roles, keyboard navigation, and focus management</li>
          <li>Complements Angular Material — use Material for ready-made UI, <code>&#64;angular/aria</code> for custom designs</li>
          <li>Directives for <code>listbox</code>, <code>combobox</code>, <code>dialog</code>, <code>tabs</code>, and more</li>
          <li>Follows WAI-ARIA Authoring Practices for each pattern</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .directive-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 12px;
    }
    .directive-card {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      border-radius: 8px;
      border: 1px solid var(--mat-sys-outline-variant);
      background: var(--mat-sys-surface-container-low);
    }
    .directive-card mat-icon {
      color: var(--mat-sys-primary);
      margin-top: 2px;
    }
    .directive-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .directive-info span {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
    }
    .custom-listbox {
      max-width: 400px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 16px;
    }
    .custom-option {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      cursor: pointer;
      transition: background 0.15s ease;
      outline: none;
    }
    .custom-option:hover {
      background: var(--mat-sys-surface-container);
    }
    .custom-option:focus-visible {
      background: var(--mat-sys-surface-container);
      outline: 2px solid var(--mat-sys-primary);
      outline-offset: -2px;
    }
    .custom-option.selected {
      background: var(--mat-sys-primary-container);
    }
    .custom-option + .custom-option {
      border-top: 1px solid var(--mat-sys-outline-variant);
    }
    .check-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
    .custom-option.selected .check-icon {
      color: var(--mat-sys-primary);
    }
    .option-hint {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
      display: block;
    }
    .selection-result {
      font-size: 15px;
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-bottom: 16px;
    }
    .comparison-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    .comparison-col h4 {
      margin: 0 0 8px;
      color: var(--mat-sys-primary);
    }
    .comparison-col ul {
      margin: 0;
      padding-left: 20px;
    }
    .comparison-col li {
      padding: 4px 0;
      font-size: 14px;
    }
  `,
})
export class AngularAriaDemo {
  readonly selectedOption = signal('angular');

  readonly directives = [
    { name: 'cdkListbox', icon: 'list', description: 'Single/multi-select list with keyboard nav and ARIA roles' },
    { name: 'cdkCombobox', icon: 'search', description: 'Autocomplete/dropdown with aria-expanded and filtering' },
    { name: 'cdkDialog', icon: 'open_in_new', description: 'Modal/non-modal dialog with focus trapping and escape handling' },
    { name: 'cdkTabs', icon: 'tab', description: 'Tabbed interface with arrow-key navigation and ARIA roles' },
    { name: 'cdkMenu', icon: 'menu', description: 'Dropdown/context menus with keyboard navigation' },
    { name: 'cdkTooltip', icon: 'info', description: 'Accessible tooltip with aria-describedby management' },
  ];

  readonly listboxOptions = [
    { id: 'angular', label: 'Angular', hint: 'Full-featured framework by Google' },
    { id: 'react', label: 'React', hint: 'UI library by Meta' },
    { id: 'vue', label: 'Vue', hint: 'Progressive framework by Evan You' },
    { id: 'svelte', label: 'Svelte', hint: 'Compiler-based framework' },
  ];

  getSelectedLabel(): string {
    return this.listboxOptions.find(o => o.id === this.selectedOption())?.label ?? '';
  }

  readonly listboxCode = `<!-- @angular/aria: Headless Listbox -->
<ul cdkListbox [(cdkListboxValue)]="selectedFramework">
  <li cdkOption="angular">Angular</li>
  <li cdkOption="react">React</li>
  <li cdkOption="vue">Vue</li>
  <li cdkOption="svelte">Svelte</li>
</ul>

<!-- The directives automatically add: -->
<!-- role="listbox" on the <ul> -->
<!-- role="option" on each <li> -->
<!-- aria-selected="true" on the active option -->
<!-- Keyboard: ArrowUp/Down to navigate, Enter/Space to select -->
<!-- Focus management: aria-activedescendant tracking -->

<!-- Style it however you want — no Material styles included! -->`;

  readonly comboboxCode = `<!-- @angular/aria: Headless Combobox -->
<div cdkCombobox [(cdkComboboxValue)]="selectedCity">
  <input
    cdkComboboxInput
    placeholder="Search cities..."
  />
  <ul cdkListbox>
    @for (city of filteredCities(); track city) {
      <li [cdkOption]="city">{{ city }}</li>
    }
  </ul>
</div>

<!-- Automatically manages: -->
<!-- role="combobox" on the wrapper -->
<!-- aria-expanded when the dropdown opens -->
<!-- aria-autocomplete="list" on the input -->
<!-- aria-activedescendant for highlight tracking -->
<!-- Keyboard: ArrowDown opens, typing filters, Escape closes -->`;

  readonly dialogCode = `<!-- @angular/aria: Headless Dialog -->
<button (click)="openDialog()">Open Settings</button>

<ng-template #settingsDialog>
  <div cdkDialog aria-labelledby="dialog-title">
    <h2 id="dialog-title">Settings</h2>
    <p>Configure your preferences below.</p>

    <button cdkDialogClose>Close</button>
  </div>
</ng-template>

<!-- Automatically manages: -->
<!-- role="dialog" and aria-modal="true" -->
<!-- Focus trap — Tab cycles within dialog -->
<!-- Escape key closes the dialog -->
<!-- Restores focus to trigger element on close -->
<!-- Inert background (aria-hidden on siblings) -->`;
}
