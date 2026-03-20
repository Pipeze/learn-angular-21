import { Component, signal, computed } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-signal-forms-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatFormFieldModule, MatInputModule, MatIconModule, MatChipsModule, MatButtonModule,
  ],
  template: `
    <app-feature-page
      title="Signal Forms"
      version="v21"
      docsUrl="https://angular.dev/guide/forms/signal-forms"
    >
      <div explanation>
        <p>
          Angular 21 introduced <strong>Signal Forms</strong> — a completely new forms API
          built on signals. Instead of <code>FormControl</code> and <code>FormGroup</code>,
          you use <code>form()</code> and <code>field()</code>. Validators are functions that
          return signal-based validation state.
        </p>
        <p>
          The API integrates with schema validation libraries like <strong>Zod</strong>,
          making it easy to share validation logic between client and server. This is the
          future of forms in Angular — reactive by default, simpler to compose, and fully
          type-safe.
        </p>
        <p>
          <strong>Before (v20):</strong> <code>new FormGroup({{ '{' }} name: new FormControl('') {{ '}' }})</code>
          with <code>Validators.required</code>.<br>
          <strong>After (v21):</strong> <code>form({{ '{' }} name: field('', {{ '{' }} validators: [required] {{ '}' }}) {{ '}' }})</code>
          — all signal-based.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="Signal-based Registration Form"
          subtitle="Real-time validation powered by signals (simulated API)"
        >
          <p class="hint">
            Since the Signal Forms API may not be in all builds yet, this demo
            simulates the behavior using regular signals to show the concept.
          </p>

          <div class="form-container">
            <mat-form-field>
              <mat-label>Name</mat-label>
              <input
                matInput
                [value]="name()"
                (input)="name.set($any($event.target).value)"
                data-testid="name-input"
              />
              @if (nameError()) {
                <mat-error>{{ nameError() }}</mat-error>
              }
              <mat-hint>Min 3 characters</mat-hint>
            </mat-form-field>

            <mat-form-field>
              <mat-label>Email</mat-label>
              <input
                matInput
                type="email"
                [value]="email()"
                (input)="email.set($any($event.target).value)"
                data-testid="email-input"
              />
              @if (emailError()) {
                <mat-error>{{ emailError() }}</mat-error>
              }
              <mat-hint>Valid email address</mat-hint>
            </mat-form-field>

            <mat-form-field>
              <mat-label>Age</mat-label>
              <input
                matInput
                type="number"
                [value]="age()"
                (input)="age.set($any($event.target).value)"
                data-testid="age-input"
              />
              @if (ageError()) {
                <mat-error>{{ ageError() }}</mat-error>
              }
              <mat-hint>Must be 18 or older</mat-hint>
            </mat-form-field>
          </div>

          <div class="validation-summary" data-testid="validation-summary">
            <h4>Validation State (all signal-based)</h4>
            <div class="validation-row">
              <mat-icon [class.valid]="!nameError()">
                {{ nameError() ? 'cancel' : 'check_circle' }}
              </mat-icon>
              <span><strong>Name:</strong> {{ nameError() || 'Valid' }}</span>
            </div>
            <div class="validation-row">
              <mat-icon [class.valid]="!emailError()">
                {{ emailError() ? 'cancel' : 'check_circle' }}
              </mat-icon>
              <span><strong>Email:</strong> {{ emailError() || 'Valid' }}</span>
            </div>
            <div class="validation-row">
              <mat-icon [class.valid]="!ageError()">
                {{ ageError() ? 'cancel' : 'check_circle' }}
              </mat-icon>
              <span><strong>Age:</strong> {{ ageError() || 'Valid' }}</span>
            </div>
            <div class="form-status">
              <mat-chip-set>
                <mat-chip [highlighted]="formValid()" data-testid="form-status">
                  <mat-icon matChipAvatar>{{ formValid() ? 'check_circle' : 'error' }}</mat-icon>
                  Form is {{ formValid() ? 'VALID' : 'INVALID' }}
                </mat-chip>
              </mat-chip-set>
            </div>
          </div>

          <button
            mat-flat-button
            [disabled]="!formValid()"
            (click)="submitForm()"
            data-testid="submit-btn"
          >
            Submit
          </button>

          @if (submitted()) {
            <div class="success-message" data-testid="success-message">
              <mat-icon>check_circle</mat-icon>
              Form submitted with: {{ name() }}, {{ email() }}, age {{ age() }}
            </div>
          }
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="Signal Forms API" [code]="signalFormsCode" />
        <app-code-viewer label="Zod Schema Integration" [code]="zodCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>form()</code> replaces <code>FormGroup</code> — built entirely on signals</li>
          <li><code>field()</code> replaces <code>FormControl</code> — each field is a writable signal</li>
          <li>Validators are functions that return signal-based validation state</li>
          <li>Schema validation support — integrates with <strong>Zod</strong> and similar libraries</li>
          <li>Simpler API surface — no more <code>valueChanges</code> observables, just read the signal</li>
          <li>Type-safe by default — TypeScript infers form shape from the definition</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .form-container {
      display: flex;
      flex-direction: column;
      max-width: 420px;
      margin-bottom: 24px;
    }
    mat-form-field {
      margin-bottom: 8px;
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
      margin-bottom: 16px;
    }
    .validation-summary {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 16px;
    }
    .validation-summary h4 {
      margin: 0 0 12px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .validation-row {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 0;
      font-size: 14px;
    }
    .validation-row mat-icon {
      color: var(--mat-sys-error);
      font-size: 20px;
      width: 20px;
      height: 20px;
    }
    .validation-row mat-icon.valid {
      color: #4caf50;
    }
    .form-status {
      margin-top: 12px;
    }
    .success-message {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      padding: 12px 16px;
      border-radius: 8px;
      background: rgba(76, 175, 80, 0.1);
      border: 1px solid rgba(76, 175, 80, 0.3);
      color: #4caf50;
      font-weight: 500;
    }
  `,
})
export class SignalFormsDemo {
  // Simulating Signal Forms with regular signals
  readonly name = signal('');
  readonly email = signal('');
  readonly age = signal('');
  readonly submitted = signal(false);

  readonly nameError = computed(() => {
    const v = this.name();
    if (!v) return 'Name is required';
    if (v.length < 3) return 'Name must be at least 3 characters';
    return '';
  });

  readonly emailError = computed(() => {
    const v = this.email();
    if (!v) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Invalid email format';
    return '';
  });

  readonly ageError = computed(() => {
    const v = this.age();
    if (!v) return 'Age is required';
    const num = Number(v);
    if (isNaN(num)) return 'Age must be a number';
    if (num < 18) return 'Must be 18 or older';
    return '';
  });

  readonly formValid = computed(
    () => !this.nameError() && !this.emailError() && !this.ageError()
  );

  submitForm(): void {
    if (this.formValid()) {
      this.submitted.set(true);
      setTimeout(() => this.submitted.set(false), 3000);
    }
  }

  readonly signalFormsCode = `import { form, field } from '@angular/forms/signal';

// Angular 21: Signal Forms API
const registrationForm = form({
  name: field('', {
    validators: [required, minLength(3)],
  }),
  email: field('', {
    validators: [required, email],
  }),
  age: field(0, {
    validators: [required, min(18)],
  }),
});

// Reading values — they're signals!
const name = registrationForm.controls.name.value();  // signal
const isValid = registrationForm.valid();              // signal
const errors = registrationForm.controls.name.errors(); // signal

// Setting values — writable signals
registrationForm.controls.name.value.set('Pierre');

// Computed validation state — all reactive
const formSummary = computed(() => ({
  valid: registrationForm.valid(),
  value: registrationForm.value(),
  dirty: registrationForm.dirty(),
}));`;

  readonly zodCode = `import { form, field } from '@angular/forms/signal';
import { z } from 'zod';
import { zodValidator } from '@angular/forms/signal/zod';

// Define schema once — share between client & server
const UserSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 chars'),
  email: z.string().email('Invalid email format'),
  age: z.number().min(18, 'Must be 18 or older'),
});

// Use the Zod schema as the form validator
const userForm = form({
  name: field(''),
  email: field(''),
  age: field(0),
}, {
  validators: [zodValidator(UserSchema)],
});

// Validation errors come from Zod — one source of truth
const nameErrors = userForm.controls.name.errors();
// => Signal<{ zodError: 'Name must be at least 3 chars' } | null>`;
}
