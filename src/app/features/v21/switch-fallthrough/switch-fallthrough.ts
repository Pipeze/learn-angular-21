import { Component, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

@Component({
  selector: 'app-switch-fallthrough-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatFormFieldModule, MatSelectModule, MatIconModule, MatChipsModule,
  ],
  template: `
    <app-feature-page
      title="@switch Fallthrough"
      version="v21"
      docsUrl="https://angular.dev/guide/templates/control-flow"
    >
      <div explanation>
        <p>
          Angular 21 added <strong>fallthrough support</strong> to <code>&#64;switch</code>
          blocks. Multiple <code>&#64;case</code> values can share the same template block
          by listing cases consecutively without a block body — similar to C-style switch
          fallthrough.
        </p>
        <p>
          This avoids duplicating template blocks when multiple values should render the
          same content. Previously, you had to use <code>&#64;if</code> with multiple
          conditions or repeat the same block in each <code>&#64;case</code>.
        </p>
        <p>
          <strong>Before (v20):</strong> Each <code>&#64;case</code> needed its own template
          block, even if identical.<br>
          <strong>After (v21):</strong> Empty <code>&#64;case</code> blocks fall through to
          the next case's template.
        </p>
      </div>

      <div demo>
        <app-demo-card
          title="HTTP Status Code Classifier"
          subtitle="Select a status code — @switch with fallthrough groups them by category"
        >
          <mat-form-field>
            <mat-label>HTTP Status Code</mat-label>
            <mat-select
              [value]="statusCode()"
              (selectionChange)="statusCode.set($event.value)"
              data-testid="status-select"
            >
              @for (code of statusCodes; track code.value) {
                <mat-option [value]="code.value">
                  {{ code.value }} — {{ code.label }}
                </mat-option>
              }
            </mat-select>
          </mat-form-field>

          <div class="status-result" data-testid="status-result">
            @switch (statusCode()) {
              @case (200)
              @case (201)
              @case (204) {
                <div class="status-card success">
                  <mat-icon>check_circle</mat-icon>
                  <div>
                    <strong>2xx — Success</strong>
                    <p>The request was successfully received, understood, and accepted.</p>
                    <mat-chip-set>
                      <mat-chip>{{ statusCode() }}</mat-chip>
                      <mat-chip highlighted>Success</mat-chip>
                    </mat-chip-set>
                  </div>
                </div>
              }
              @case (301)
              @case (302)
              @case (304) {
                <div class="status-card redirect">
                  <mat-icon>directions</mat-icon>
                  <div>
                    <strong>3xx — Redirection</strong>
                    <p>Further action needs to be taken to complete the request.</p>
                    <mat-chip-set>
                      <mat-chip>{{ statusCode() }}</mat-chip>
                      <mat-chip highlighted>Redirect</mat-chip>
                    </mat-chip-set>
                  </div>
                </div>
              }
              @case (400)
              @case (401)
              @case (403)
              @case (404)
              @case (422) {
                <div class="status-card client-error">
                  <mat-icon>error</mat-icon>
                  <div>
                    <strong>4xx — Client Error</strong>
                    <p>The request contains bad syntax or cannot be fulfilled.</p>
                    <mat-chip-set>
                      <mat-chip>{{ statusCode() }}</mat-chip>
                      <mat-chip highlighted>Client Error</mat-chip>
                    </mat-chip-set>
                  </div>
                </div>
              }
              @case (500)
              @case (502)
              @case (503) {
                <div class="status-card server-error">
                  <mat-icon>cloud_off</mat-icon>
                  <div>
                    <strong>5xx — Server Error</strong>
                    <p>The server failed to fulfill a valid request.</p>
                    <mat-chip-set>
                      <mat-chip>{{ statusCode() }}</mat-chip>
                      <mat-chip highlighted>Server Error</mat-chip>
                    </mat-chip-set>
                  </div>
                </div>
              }
              @default {
                <div class="status-card unknown">
                  <mat-icon>help_outline</mat-icon>
                  <div>
                    <strong>Unknown Status</strong>
                    <p>Select a status code to see the classification.</p>
                  </div>
                </div>
              }
            }
          </div>
        </app-demo-card>

        <app-demo-card
          title="Day of the Week — Weekday vs Weekend"
          subtitle="Another fallthrough example grouping days"
        >
          <mat-form-field>
            <mat-label>Day of the Week</mat-label>
            <mat-select
              [value]="day()"
              (selectionChange)="day.set($event.value)"
              data-testid="day-select"
            >
              @for (d of days; track d) {
                <mat-option [value]="d">{{ d }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <div class="day-result" data-testid="day-result">
            @switch (day()) {
              @case ('Monday')
              @case ('Tuesday')
              @case ('Wednesday')
              @case ('Thursday')
              @case ('Friday') {
                <div class="day-badge weekday">
                  <mat-icon>work</mat-icon>
                  <span><strong>{{ day() }}</strong> is a <strong>weekday</strong> — time to code!</span>
                </div>
              }
              @case ('Saturday')
              @case ('Sunday') {
                <div class="day-badge weekend">
                  <mat-icon>weekend</mat-icon>
                  <span><strong>{{ day() }}</strong> is the <strong>weekend</strong> — time to rest!</span>
                </div>
              }
            }
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="@switch Fallthrough Syntax" [code]="fallthroughCode" />
        <app-code-viewer label="Before vs After" [code]="beforeAfterCode" />
      </div>

      <div takeaways>
        <ul>
          <li><strong>Multiple <code>&#64;case</code> values share one template block</strong> — no duplication</li>
          <li>Empty <code>&#64;case</code> blocks fall through to the next case with a body</li>
          <li>Cleaner conditional rendering for grouping related values</li>
          <li>Works like C-style switch fallthrough — intuitive for most developers</li>
          <li>Combine with <code>&#64;default</code> for a catch-all case</li>
          <li>No <code>break</code> keyword needed — the block body terminates the match</li>
        </ul>
      </div>
    </app-feature-page>
  `,
  styles: `
    mat-form-field {
      display: block;
      max-width: 360px;
      margin-bottom: 16px;
    }
    .status-card {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      padding: 20px;
      border-radius: 12px;
      border: 1px solid;
    }
    .status-card mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      margin-top: 2px;
    }
    .status-card strong {
      display: block;
      font-size: 16px;
      margin-bottom: 4px;
    }
    .status-card p {
      margin: 0 0 12px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .status-card.success {
      background: rgba(76, 175, 80, 0.08);
      border-color: rgba(76, 175, 80, 0.3);
    }
    .status-card.success mat-icon {
      color: #4caf50;
    }
    .status-card.redirect {
      background: rgba(33, 150, 243, 0.08);
      border-color: rgba(33, 150, 243, 0.3);
    }
    .status-card.redirect mat-icon {
      color: #2196f3;
    }
    .status-card.client-error {
      background: rgba(255, 152, 0, 0.08);
      border-color: rgba(255, 152, 0, 0.3);
    }
    .status-card.client-error mat-icon {
      color: #ff9800;
    }
    .status-card.server-error {
      background: rgba(244, 67, 54, 0.08);
      border-color: rgba(244, 67, 54, 0.3);
    }
    .status-card.server-error mat-icon {
      color: #f44336;
    }
    .status-card.unknown {
      background: var(--mat-sys-surface-container-low);
      border-color: var(--mat-sys-outline-variant);
    }
    .status-card.unknown mat-icon {
      color: var(--mat-sys-on-surface-variant);
    }
    .day-badge {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border-radius: 12px;
      font-size: 15px;
    }
    .day-badge.weekday {
      background: rgba(33, 150, 243, 0.08);
      border: 1px solid rgba(33, 150, 243, 0.3);
    }
    .day-badge.weekday mat-icon {
      color: #2196f3;
    }
    .day-badge.weekend {
      background: rgba(76, 175, 80, 0.08);
      border: 1px solid rgba(76, 175, 80, 0.3);
    }
    .day-badge.weekend mat-icon {
      color: #4caf50;
    }
  `,
})
export class SwitchFallthroughDemo {
  readonly statusCode = signal(200);
  readonly day = signal('Monday');

  readonly days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  readonly statusCodes = [
    { value: 200, label: 'OK' },
    { value: 201, label: 'Created' },
    { value: 204, label: 'No Content' },
    { value: 301, label: 'Moved Permanently' },
    { value: 302, label: 'Found' },
    { value: 304, label: 'Not Modified' },
    { value: 400, label: 'Bad Request' },
    { value: 401, label: 'Unauthorized' },
    { value: 403, label: 'Forbidden' },
    { value: 404, label: 'Not Found' },
    { value: 422, label: 'Unprocessable Entity' },
    { value: 500, label: 'Internal Server Error' },
    { value: 502, label: 'Bad Gateway' },
    { value: 503, label: 'Service Unavailable' },
  ];

  readonly fallthroughCode = `<!-- Angular 21: @switch with fallthrough -->

@switch (statusCode()) {
  <!-- Empty @case blocks fall through to the next block with a body -->
  @case (200)
  @case (201)
  @case (204) {
    <div class="success">2xx — Success</div>
  }

  @case (301)
  @case (302)
  @case (304) {
    <div class="redirect">3xx — Redirection</div>
  }

  @case (400)
  @case (401)
  @case (403)
  @case (404)
  @case (422) {
    <div class="error">4xx — Client Error</div>
  }

  @case (500)
  @case (502)
  @case (503) {
    <div class="error">5xx — Server Error</div>
  }

  @default {
    <div>Unknown status code</div>
  }
}`;

  readonly beforeAfterCode = `// BEFORE (v20): Duplicate blocks for each case
@switch (day()) {
  @case ('Monday') {
    <p>Weekday — time to work!</p>
  }
  @case ('Tuesday') {
    <p>Weekday — time to work!</p>  <!-- duplicated! -->
  }
  @case ('Wednesday') {
    <p>Weekday — time to work!</p>  <!-- duplicated! -->
  }
  @case ('Saturday') {
    <p>Weekend — time to rest!</p>
  }
  @case ('Sunday') {
    <p>Weekend — time to rest!</p>  <!-- duplicated! -->
  }
}

// AFTER (v21): Fallthrough — no duplication!
@switch (day()) {
  @case ('Monday')
  @case ('Tuesday')
  @case ('Wednesday')
  @case ('Thursday')
  @case ('Friday') {
    <p>Weekday — time to work!</p>
  }
  @case ('Saturday')
  @case ('Sunday') {
    <p>Weekend — time to rest!</p>
  }
}`;
}
