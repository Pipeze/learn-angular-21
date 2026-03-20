import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-resource-snapshot-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatIconModule,
  ],
  template: `
    <app-feature-page title="ResourceSnapshot API" version="v21">
      <div explanation>
        <p>
          Angular 21 introduced <code>ResourceSnapshot</code> -- a <code>snapshot()</code> signal on
          resources that provides the current state as a <strong>plain object</strong> containing
          <code>status</code>, <code>value</code>, and <code>error</code> rather than separate
          signals.
        </p>
        <p>
          Additionally, <code>resourceFromSnapshots()</code> lets you create resources from snapshot
          streams, which is useful for <strong>testing</strong> and building custom data sources
          that integrate with Angular's resource system.
        </p>
      </div>

      <div demo>
        <app-demo-card title="snapshot() vs Individual Signals" subtitle="Compare reading resource state in two ways">
          <div class="comparison">
            <div class="comparison-panel">
              <h3>
                <mat-icon>call_split</mat-icon>
                Before: Individual Signals
              </h3>
              <app-code-viewer label="Multiple signal reads" [code]="beforeSnapshot" />
              <p class="panel-note">
                Three separate signal reads. Each creates its own reactive dependency.
                Checking multiple properties requires multiple reads.
              </p>
            </div>
            <div class="comparison-panel">
              <h3>
                <mat-icon>join</mat-icon>
                After: snapshot()
              </h3>
              <app-code-viewer label="Single snapshot read" [code]="afterSnapshot" />
              <p class="panel-note">
                One signal read returns the full state. Consistent snapshot of status +
                value + error in a single object.
              </p>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="ResourceSnapshot Interface" subtitle="The shape of the snapshot object">
          <app-code-viewer label="ResourceSnapshot<T>" [code]="snapshotInterface" />
        </app-demo-card>

        <app-demo-card title="resourceFromSnapshots()" subtitle="Create resources from custom snapshot streams for testing or custom data sources">
          <app-code-viewer label="Creating resources from snapshots" [code]="fromSnapshotsExample" />
          <div class="info-box">
            <mat-icon>info</mat-icon>
            <div>
              <p><strong>Use cases for resourceFromSnapshots():</strong></p>
              <ul>
                <li>Unit testing -- provide controlled state sequences without real HTTP</li>
                <li>WebSocket or SSE data sources wrapped as resources</li>
                <li>Adapter pattern for legacy data services</li>
                <li>Mock resources for Storybook or component previews</li>
              </ul>
            </div>
          </div>
        </app-demo-card>

        <app-demo-card title="Practical Testing Example" subtitle="Using resourceFromSnapshots() in a Vitest spec">
          <app-code-viewer label="Vitest spec" [code]="testingExample" />
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="ResourceSnapshot API" [code]="fullSourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>snapshot()</code> returns a <code>ResourceSnapshot</code> object with <code>status</code>, <code>value</code>, and <code>error</code> in one read</li>
          <li>Provides a <strong>consistent view</strong> of resource state -- no risk of reading mismatched signals</li>
          <li><code>resourceFromSnapshots()</code> creates resources from custom snapshot streams</li>
          <li>Ideal for <strong>testing</strong> -- provide controlled state transitions without HTTP</li>
          <li>Enables wrapping non-HTTP data sources (WebSocket, SSE) as Angular resources</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    .comparison {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 8px;
    }
    @media (max-width: 768px) {
      .comparison {
        grid-template-columns: 1fr;
      }
    }
    .comparison-panel h3 {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0 0 12px;
      font-size: 15px;
      font-weight: 500;
    }
    .comparison-panel h3 mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: var(--mat-sys-primary);
    }
    .panel-note {
      margin: 4px 0 0;
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
      line-height: 1.5;
    }
    .info-box {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 16px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      margin-top: 16px;
    }
    .info-box mat-icon {
      color: var(--mat-sys-primary);
      margin-top: 2px;
    }
    .info-box p {
      margin: 0 0 8px;
      font-size: 14px;
    }
    .info-box ul {
      margin: 0;
      padding-left: 20px;
      font-size: 14px;
    }
    .info-box li {
      margin-bottom: 4px;
    }
    code {
      background: var(--mat-sys-surface-container-high);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 13px;
    }
  `,
})
export class ResourceSnapshotDemo {
  readonly beforeSnapshot = `// Before: reading multiple individual signals
const status = myResource.status();   // ResourceStatus
const value  = myResource.value();    // T | undefined
const error  = myResource.error();    // unknown

// Need to coordinate multiple signal reads
if (status === ResourceStatus.Error) {
  console.log('Error:', error);
} else if (status === ResourceStatus.Resolved) {
  console.log('Data:', value);
}`;

  readonly afterSnapshot = `// After: single snapshot() call
const snap = myResource.snapshot();

// snap is a ResourceSnapshot<T> with everything
console.log(snap.status);  // ResourceStatus
console.log(snap.value);   // T | undefined
console.log(snap.error);   // unknown

// One read, one consistent state
if (snap.status === ResourceStatus.Error) {
  console.log('Error:', snap.error);
} else if (snap.status === ResourceStatus.Resolved) {
  console.log('Data:', snap.value);
}`;

  readonly snapshotInterface = `// The ResourceSnapshot interface
interface ResourceSnapshot<T> {
  // The current status of the resource
  status: ResourceStatus;

  // The current value (undefined if not yet resolved)
  value: T | undefined;

  // The error (undefined if no error)
  error: unknown;
}

// ResourceStatus enum values:
//   Idle = 0
//   Error = 1
//   Loading = 2
//   Reloading = 3
//   Resolved = 4
//   Local = 5`;

  readonly fromSnapshotsExample = `import { resourceFromSnapshots, ResourceStatus } from '@angular/core';
import { Subject } from 'rxjs';

// Create a subject to emit snapshots
const snapshots$ = new Subject<ResourceSnapshot<User>>();

// Create a resource from the snapshot stream
const userResource = resourceFromSnapshots({
  snapshots: snapshots$,
});

// Emit states manually
snapshots$.next({
  status: ResourceStatus.Loading,
  value: undefined,
  error: undefined,
});

// Later, emit the resolved value
snapshots$.next({
  status: ResourceStatus.Resolved,
  value: { id: 1, name: 'Alice' },
  error: undefined,
});

// Use in template just like any resource
// userResource.value(), userResource.status(), etc.`;

  readonly testingExample = `import { resourceFromSnapshots, ResourceStatus } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { describe, it, expect } from 'vitest';

describe('ClaimDetailComponent', () => {
  it('should display claim data when resource resolves', async () => {
    // Arrange: create a mock resource with controlled state
    const snapshots$ = new BehaviorSubject<ResourceSnapshot<Claim>>({
      status: ResourceStatus.Loading,
      value: undefined,
      error: undefined,
    });

    const mockResource = resourceFromSnapshots({
      snapshots: snapshots$,
    });

    const fixture = TestBed.createComponent(ClaimDetailComponent);
    fixture.componentRef.setInput('claimResource', mockResource);
    fixture.detectChanges();

    // Assert: loading state
    expect(fixture.nativeElement.querySelector('[data-testid="loading"]'))
      .toBeTruthy();

    // Act: transition to resolved
    snapshots$.next({
      status: ResourceStatus.Resolved,
      value: { id: 'CLM-001', amount: 5000, status: 'approved' },
      error: undefined,
    });
    fixture.detectChanges();

    // Assert: data displayed
    expect(fixture.nativeElement.querySelector('[data-testid="claim-id"]')
      .textContent).toContain('CLM-001');
  });
});`;

  readonly fullSourceCode = `// ResourceSnapshot API -- Angular 21

// 1. Reading a snapshot from an existing resource
import { httpResource } from '@angular/common/http';

const userResource = httpResource<User>(() =>
  \`/api/users/\${this.userId()}\`
);

// Get a consistent snapshot of the current state
const snap = userResource.snapshot();
// snap.status  -- ResourceStatus enum
// snap.value   -- User | undefined
// snap.error   -- unknown

// 2. Creating a resource from snapshots
import { resourceFromSnapshots, ResourceStatus } from '@angular/core';

const customResource = resourceFromSnapshots<User>({
  snapshots: myObservable$,  // Observable<ResourceSnapshot<User>>
});

// Works like any other resource:
customResource.value();      // User | undefined
customResource.status();     // ResourceStatus
customResource.error();      // unknown
customResource.snapshot();   // ResourceSnapshot<User>

// 3. Practical: wrapping a WebSocket as a resource
const wsResource = resourceFromSnapshots<StockPrice>({
  snapshots: this.stockWebSocket$.pipe(
    map(price => ({
      status: ResourceStatus.Resolved,
      value: price,
      error: undefined,
    })),
    startWith({
      status: ResourceStatus.Loading,
      value: undefined,
      error: undefined,
    }),
  ),
});`;
}
