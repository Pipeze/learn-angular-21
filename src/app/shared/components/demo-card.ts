import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-demo-card',
  imports: [MatCardModule, MatDividerModule],
  template: `
    <mat-card class="demo-card" appearance="outlined">
      @if (title()) {
        <mat-card-header>
          <mat-card-title>
            {{ title() }}
            @if (version()) {
              <span class="version-badge" [class]="version()">{{ version() }}</span>
            }
          </mat-card-title>
          @if (subtitle()) {
            <mat-card-subtitle>{{ subtitle() }}</mat-card-subtitle>
          }
        </mat-card-header>
      }
      <mat-card-content>
        <ng-content />
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    .demo-card {
      margin-bottom: 24px;
    }

    mat-card-header {
      margin-bottom: 16px;
    }

    mat-card-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    mat-card-content {
      padding-top: 8px;
    }
  `,
})
export class DemoCard {
  readonly title = input<string>();
  readonly subtitle = input<string>();
  readonly version = input<string>();
}
