import { Component, signal, computed } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface JsonPlaceholderUser {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string; street: string };
}

@Component({
  selector: 'app-http-resource-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="httpResource()"
      version="v20"
      docsUrl="https://angular.dev/guide/http/resource"
    >
      <div explanation>
        <p>
          Angular 20 introduced <code>httpResource()</code> — a <strong>signal-based HTTP data
          loading primitive</strong>. It combines the reactivity of signals with Angular's
          <code>HttpClient</code>. You provide a URL (or request config) and get back a resource
          with <code>.value()</code>, <code>.status()</code>, <code>.error()</code> signals.
        </p>
        <p>
          It <strong>auto-refetches</strong> when reactive parameters change — no manual
          subscription management needed. It returns a <code>WritableResource</code> and works
          seamlessly with <code>HttpClient</code> interceptors.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Fetch User from JSONPlaceholder" subtitle="Change the User ID to trigger auto-refetch">
          <div class="controls">
            <mat-form-field>
              <mat-label>User ID</mat-label>
              <input
                matInput
                type="number"
                [value]="userId()"
                (input)="onUserIdChange($event)"
                min="1"
                max="10"
                data-testid="user-id-input"
              />
            </mat-form-field>

            <div class="quick-buttons">
              @for (id of [1, 2, 3, 4, 5]; track id) {
                <button
                  mat-stroked-button
                  (click)="userId.set(id)"
                  [class.active]="userId() === id"
                  data-testid="user-button"
                >
                  User {{ id }}
                </button>
              }
            </div>

            <button
              mat-stroked-button
              (click)="userResource.reload()"
              data-testid="reload-button"
            >
              <mat-icon>refresh</mat-icon>
              Reload
            </button>
          </div>

          <div class="status-row">
            <mat-chip-set>
              <mat-chip [highlighted]="userResource.status() === 'resolved'">
                Status: {{ statusLabel() }}
              </mat-chip>
            </mat-chip-set>
          </div>

          @if (userResource.isLoading()) {
            <div class="loading" data-testid="loading-indicator">
              <mat-spinner diameter="32" />
              <span>Fetching user data...</span>
            </div>
          }

          @if (userResource.value(); as user) {
            <div class="user-card" data-testid="user-card">
              <div class="user-header">
                <mat-icon>person</mat-icon>
                <div>
                  <p class="user-name">{{ user.name }}</p>
                  <p class="user-username">{{ '@' }}{{ user.username }}</p>
                </div>
              </div>
              <div class="user-details">
                <p><mat-icon>email</mat-icon> {{ user.email }}</p>
                <p><mat-icon>phone</mat-icon> {{ user.phone }}</p>
                <p><mat-icon>language</mat-icon> {{ user.website }}</p>
                <p><mat-icon>business</mat-icon> {{ user.company.name }}</p>
                <p><mat-icon>location_on</mat-icon> {{ user.address.street }}, {{ user.address.city }}</p>
              </div>
            </div>
          }

          @if (userResource.error(); as error) {
            <div class="error-card" data-testid="error-message">
              <mat-icon color="warn">error</mat-icon>
              <span>{{ error }}</span>
            </div>
          }

          <p class="hint">Try IDs 1-10 for valid users. The resource auto-refetches when the ID signal changes.</p>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="httpResource() Definition" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>httpResource()</code> provides <strong>signal-based HTTP loading</strong> with automatic state tracking</li>
          <li>Auto-refetches when reactive parameters (signals) change</li>
          <li>Built-in <code>.status()</code>, <code>.value()</code>, <code>.error()</code>, and <code>.isLoading()</code> signals</li>
          <li>Returns a <code>WritableResource</code> — you can optimistically set the value</li>
          <li>Works with <code>HttpClient</code> interceptors for auth headers, caching, etc.</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .controls {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    mat-form-field { max-width: 120px; }
    .quick-buttons {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .quick-buttons button.active {
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
    }
    .status-row { margin-bottom: 16px; }
    .loading {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      color: var(--mat-sys-on-surface-variant);
    }
    .user-card {
      padding: 20px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      margin-bottom: 16px;
    }
    .user-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--mat-sys-outline-variant);
    }
    .user-header mat-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
      color: var(--mat-sys-primary);
    }
    .user-name {
      margin: 0;
      font-size: 18px;
      font-weight: 500;
    }
    .user-username {
      margin: 2px 0 0;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .user-details p {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 6px 0;
      font-size: 14px;
    }
    .user-details mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: var(--mat-sys-on-surface-variant);
    }
    .error-card {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 16px;
      border: 1px solid var(--mat-sys-error);
      border-radius: 12px;
      color: var(--mat-sys-error);
      margin-bottom: 16px;
    }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
    }
  `,
})
export class HttpResourceDemo {
  readonly userId = signal(1);

  // httpResource() — signal-based HTTP data loading
  readonly userResource = httpResource<JsonPlaceholderUser>(() =>
    `https://jsonplaceholder.typicode.com/users/${this.userId()}`
  );

  readonly statusLabel = computed(() => {
    const status = this.userResource.status();
    switch (status) {
      case 'idle': return 'Idle';
      case 'error': return 'Error';
      case 'loading': return 'Loading';
      case 'reloading': return 'Reloading';
      case 'resolved': return 'Resolved';
      case 'local': return 'Local';
      default: return `Unknown (${status})`;
    }
  });

  onUserIdChange(event: Event): void {
    const value = parseInt((event.target as HTMLInputElement).value, 10);
    if (!isNaN(value) && value > 0) {
      this.userId.set(value);
    }
  }

  readonly sourceCode = `// Signal drives the URL parameter
readonly userId = signal(1);

// httpResource() — signal-based HTTP loading
readonly userResource = httpResource<User>(() =>
  \`https://jsonplaceholder.typicode.com/users/\${this.userId()}\`
);

// Access reactive states:
userResource.value()      // User | undefined
userResource.status()     // ResourceStatus enum
userResource.isLoading()  // boolean
userResource.error()      // unknown

// Force refetch:
userResource.reload();

// With full request config:
readonly userResource = httpResource<User>(() => ({
  url: \`/api/users/\${this.userId()}\`,
  method: 'GET',
  headers: { 'Accept': 'application/json' },
}));`;
}
