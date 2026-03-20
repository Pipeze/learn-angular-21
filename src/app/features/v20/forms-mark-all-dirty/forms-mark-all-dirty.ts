import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-forms-mark-all-dirty-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule,
  ],
  template: `
    <app-feature-page
      title="markAllAsDirty()"
      version="v20"
      docsUrl="https://angular.dev/api/forms/AbstractControl#markAllAsDirty"
    >
      <div explanation>
        <p>
          Angular 20 added <code>markAllAsDirty()</code> to <code>AbstractControl</code>,
          <code>FormGroup</code>, and <code>FormArray</code>. This method recursively marks the
          control and all its descendants as dirty — perfect for "show all errors on submit" patterns.
        </p>
        <p>
          <strong>Before (v19):</strong> You needed to iterate through all controls manually using
          <code>Object.keys(form.controls).forEach(...)</code> to mark each one as dirty.<br>
          <strong>After (v20):</strong> A single call to <code>markAllAsDirty()</code> handles
          the entire form tree recursively.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Registration Form"
          subtitle="Click Submit to reveal all validation errors at once"
        >
          <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
            <mat-form-field>
              <mat-label>Full Name</mat-label>
              <input matInput formControlName="name" data-testid="name-input" />
              @if (form.controls.name.dirty && form.controls.name.hasError('required')) {
                <mat-error>Name is required</mat-error>
              }
              @if (form.controls.name.dirty && form.controls.name.hasError('minlength')) {
                <mat-error>Name must be at least 2 characters</mat-error>
              }
            </mat-form-field>

            <mat-form-field>
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" data-testid="email-input" />
              @if (form.controls.email.dirty && form.controls.email.hasError('required')) {
                <mat-error>Email is required</mat-error>
              }
              @if (form.controls.email.dirty && form.controls.email.hasError('email')) {
                <mat-error>Please enter a valid email address</mat-error>
              }
            </mat-form-field>

            <mat-form-field>
              <mat-label>Age</mat-label>
              <input matInput formControlName="age" type="number" data-testid="age-input" />
              @if (form.controls.age.dirty && form.controls.age.hasError('required')) {
                <mat-error>Age is required</mat-error>
              }
              @if (form.controls.age.dirty && form.controls.age.hasError('min')) {
                <mat-error>Age must be at least 18</mat-error>
              }
              @if (form.controls.age.dirty && form.controls.age.hasError('max')) {
                <mat-error>Age must be at most 120</mat-error>
              }
            </mat-form-field>

            <div class="button-row">
              <button
                mat-raised-button
                type="submit"
                data-testid="submit-button"
              >
                <mat-icon>send</mat-icon>
                Submit (markAllAsDirty)
              </button>
              <button
                mat-stroked-button
                type="button"
                (click)="resetForm()"
                data-testid="reset-button"
              >
                <mat-icon>refresh</mat-icon>
                Reset
              </button>
            </div>
          </form>

          <div class="state-display" data-testid="form-state">
            <h4>Form Control State</h4>
            <div class="state-grid">
              <div class="state-item">
                <span class="label">name</span>
                <span class="badge" [class.dirty]="form.controls.name.dirty">
                  {{ form.controls.name.dirty ? 'dirty' : 'pristine' }}
                </span>
                <span class="badge" [class.invalid]="form.controls.name.invalid">
                  {{ form.controls.name.valid ? 'valid' : 'invalid' }}
                </span>
              </div>
              <div class="state-item">
                <span class="label">email</span>
                <span class="badge" [class.dirty]="form.controls.email.dirty">
                  {{ form.controls.email.dirty ? 'dirty' : 'pristine' }}
                </span>
                <span class="badge" [class.invalid]="form.controls.email.invalid">
                  {{ form.controls.email.valid ? 'valid' : 'invalid' }}
                </span>
              </div>
              <div class="state-item">
                <span class="label">age</span>
                <span class="badge" [class.dirty]="form.controls.age.dirty">
                  {{ form.controls.age.dirty ? 'dirty' : 'pristine' }}
                </span>
                <span class="badge" [class.invalid]="form.controls.age.invalid">
                  {{ form.controls.age.valid ? 'valid' : 'invalid' }}
                </span>
              </div>
            </div>
          </div>

          @if (submitted()) {
            <div class="result" [class.success]="form.valid" [class.error]="form.invalid" data-testid="submit-result">
              @if (form.valid) {
                <mat-icon>check_circle</mat-icon>
                Form submitted successfully!
              } @else {
                <mat-icon>error</mat-icon>
                Please fix the errors above before submitting.
              }
            </div>
          }
        </app-demo-card>

        <app-demo-card
          title="Before vs After"
          subtitle="How markAllAsDirty() simplifies the submit pattern"
        >
          <app-code-viewer label="Before (v19)" [code]="beforeCode" />
          <app-code-viewer label="After (v20)" [code]="afterCode" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="markAllAsDirty() usage" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>markAllAsDirty()</code> recursively marks all controls in a form as dirty</li>
          <li>Perfect for the "show all validation errors on submit" pattern</li>
          <li>Works on <code>FormGroup</code>, <code>FormArray</code>, and <code>FormControl</code></li>
          <li>Replaces manual iteration through controls with a single method call</li>
          <li>Triggers <code>mat-error</code> display when combined with Angular Material form fields</li>
          <li>Shows validation errors instantly without the user needing to touch each field</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    mat-form-field {
      display: block;
      max-width: 400px;
      margin-bottom: 8px;
    }
    .button-row {
      display: flex;
      gap: 12px;
      margin: 16px 0;
      flex-wrap: wrap;
    }
    .state-display {
      margin-top: 16px;
      padding: 16px;
      border-radius: 8px;
      background-color: var(--mat-sys-surface-container);
    }
    .state-display h4 {
      margin: 0 0 12px;
      font-size: 14px;
      font-weight: 500;
      color: var(--mat-sys-on-surface-variant);
    }
    .state-grid {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .state-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .state-item .label {
      font-family: monospace;
      font-size: 13px;
      font-weight: 500;
      min-width: 60px;
    }
    .badge {
      font-size: 12px;
      padding: 2px 8px;
      border-radius: 12px;
      background-color: var(--mat-sys-surface-container-high);
      color: var(--mat-sys-on-surface-variant);
    }
    .badge.dirty {
      background-color: var(--mat-sys-tertiary-container);
      color: var(--mat-sys-on-tertiary-container);
    }
    .badge.invalid {
      background-color: var(--mat-sys-error-container);
      color: var(--mat-sys-on-error-container);
    }
    .result {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 14px;
    }
    .result.success {
      background-color: #e8f5e9;
      color: #2e7d32;
    }
    .result.error {
      background-color: var(--mat-sys-error-container);
      color: var(--mat-sys-on-error-container);
    }
  `,
})
export class FormsMarkAllDirtyDemo {
  private readonly fb = inject(FormBuilder);

  readonly submitted = signal(false);

  readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    age: [null as number | null, [Validators.required, Validators.min(18), Validators.max(120)]],
  });

  onSubmit(): void {
    // The star of the show — one line to mark ALL controls dirty!
    this.form.markAllAsDirty();
    this.submitted.set(true);

    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    }
  }

  resetForm(): void {
    this.form.reset();
    this.submitted.set(false);
  }

  readonly beforeCode = `// Before (v19) — manual iteration
onSubmit() {
  // Must iterate through every control manually
  Object.keys(this.form.controls).forEach(key => {
    this.form.get(key)?.markAsDirty();
  });

  // For nested FormGroups, you need recursion!
  function markAllDirty(control: AbstractControl) {
    control.markAsDirty();
    if (control instanceof FormGroup) {
      Object.values(control.controls)
        .forEach(c => markAllDirty(c));
    }
    if (control instanceof FormArray) {
      control.controls.forEach(c => markAllDirty(c));
    }
  }
  markAllDirty(this.form);
}`;

  readonly afterCode = `// After (v20) — one line!
onSubmit() {
  this.form.markAllAsDirty();
  // That's it! All controls are now dirty,
  // validation errors are visible.

  if (this.form.valid) {
    console.log('Submitted:', this.form.value);
  }
}`;

  readonly sourceCode = `// form setup
readonly form = this.fb.group({
  name: ['', [Validators.required, Validators.minLength(2)]],
  email: ['', [Validators.required, Validators.email]],
  age: [null, [Validators.required, Validators.min(18), Validators.max(120)]],
});

onSubmit(): void {
  // ✨ Angular 20: recursively marks ALL controls as dirty
  this.form.markAllAsDirty();
  this.submitted.set(true);

  if (this.form.valid) {
    console.log('Form submitted:', this.form.value);
  }
}

// Works on any AbstractControl:
// - FormGroup.markAllAsDirty()  → marks group + all children
// - FormArray.markAllAsDirty()  → marks array + all items
// - FormControl.markAllAsDirty() → marks the single control`;
}
