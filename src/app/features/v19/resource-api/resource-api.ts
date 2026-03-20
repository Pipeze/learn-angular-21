import { Component, signal, computed, resource } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const MOCK_USERS: Record<number, User> = {
  1: { id: 1, name: 'Alice Martin', email: 'alice@example.com', role: 'Admin' },
  2: { id: 2, name: 'Bob Chen', email: 'bob@example.com', role: 'Developer' },
  3: { id: 3, name: 'Clara Dupont', email: 'clara@example.com', role: 'Designer' },
};

function fetchUser(id: number): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = MOCK_USERS[id];
      if (user) {
        resolve(user);
      } else {
        reject(new Error(`User with id ${id} not found`));
      }
    }, 1200);
  });
}

@Component({
  selector: 'app-resource-api-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatFormFieldModule, MatInputModule,
    MatProgressSpinnerModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="resource() & rxResource()"
      version="v19"
      docsUrl="https://angular.dev/guide/signals/resource"
    >
      <div explanation>
        <p>
          Angular 19 introduced <code>resource()</code> and <code>rxResource()</code> as
          <strong>reactive async data loading primitives</strong>. They work with signals
          — you provide a request signal and a loader function. The resource tracks
          loading/error/value states automatically.
        </p>
        <p>
          <code>resource()</code> uses <strong>Promise-based</strong> loaders, while
          <code>rxResource()</code> uses <strong>Observable-based</strong> ones.
          Both return a <code>ResourceRef</code> with <code>.value()</code>,
          <code>.status()</code>, <code>.error()</code>, and <code>.reload()</code>.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Load User by ID" subtitle="Change the ID or reload to see resource states">
          <div class="controls">
            <mat-form-field>
              <mat-label>User ID</mat-label>
              <input
                matInput
                type="number"
                [value]="userId()"
                (input)="onUserIdChange($event)"
                min="1"
                max="5"
                data-testid="user-id-input"
              />
            </mat-form-field>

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
              <mat-chip [highlighted]="userResource.status() === 'loading'">
                Status: {{ statusLabel() }}
              </mat-chip>
            </mat-chip-set>
          </div>

          @if (userResource.isLoading()) {
            <div class="loading" data-testid="loading-indicator">
              <mat-spinner diameter="32" />
              <span>Loading user...</span>
            </div>
          }

          @if (userResource.value(); as user) {
            <div class="user-card" data-testid="user-card">
              <p><strong>Name:</strong> {{ user.name }}</p>
              <p><strong>Email:</strong> {{ user.email }}</p>
              <p><strong>Role:</strong> {{ user.role }}</p>
            </div>
          }

          @if (userResource.error(); as error) {
            <div class="error-card" data-testid="error-message">
              <mat-icon color="warn">error</mat-icon>
              <span>{{ error }}</span>
            </div>
          }

          <p class="hint">Try IDs 1–3 for valid users, or 4+ to see an error state.</p>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="resource() Definition" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>resource()</code> replaces manual loading patterns with built-in states</li>
          <li><code>rxResource()</code> bridges <strong>RxJS</strong> Observables into the same API</li>
          <li>Both track <code>loading</code>, <code>error</code>, and <code>value</code> automatically</li>
          <li><code>.reload()</code> forces a refetch without changing the request signal</li>
          <li>The loader re-runs automatically when the request signal changes</li>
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
    }
    mat-form-field { max-width: 140px; }
    .status-row { margin-bottom: 16px; }
    .loading {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      color: var(--mat-sys-on-surface-variant);
    }
    .user-card {
      padding: 16px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      margin-bottom: 16px;
    }
    .user-card p { margin: 4px 0; }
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
export class ResourceApiDemo {
  readonly userId = signal(1);

  readonly userResource = resource({
    params: () => this.userId(),
    loader: ({ params: id }) => fetchUser(id),
  });

  readonly statusLabel = computed(() => {
    const status = this.userResource.status();
    // ResourceStatus is a string union: 'idle' | 'error' | 'loading' | 'reloading' | 'resolved' | 'local'
    return status.charAt(0).toUpperCase() + status.slice(1);
  });

  onUserIdChange(event: Event): void {
    const value = parseInt((event.target as HTMLInputElement).value, 10);
    if (!isNaN(value) && value > 0) {
      this.userId.set(value);
    }
  }

  readonly sourceCode = `// Signal drives the request
readonly userId = signal(1);

// resource() — Promise-based loader
readonly userResource = resource({
  params: () => this.userId(),
  loader: ({ params: id }) => fetchUser(id),
});

// Access reactive states:
userResource.value()      // User | undefined
userResource.status()     // ResourceStatus enum
userResource.isLoading()  // boolean
userResource.error()      // unknown

// Force refetch:
userResource.reload();

// Observable-based alternative:
// readonly userResource = rxResource({
//   params: () => this.userId(),
//   loader: ({ params: id }) => this.http.get<User>(\`/api/users/\${id}\`),
// });`;
}
