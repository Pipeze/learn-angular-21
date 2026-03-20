import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { NAV_GROUPS } from '../../core/services/navigation';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="content-container">
      <header class="hero">
        <h1>Angular 19–21 Feature Catalog</h1>
        <p class="hero-subtitle">
          A comprehensive, interactive guide to every notable feature introduced in Angular 19, 20,
          and 21. Each demo includes explanations, live examples, source code, and best practices.
        </p>
        <div class="hero-stats">
          <mat-chip-set>
            <mat-chip highlighted>
              <mat-icon matChipAvatar>looks_one</mat-icon>
              12 Angular 19 features
            </mat-chip>
            <mat-chip highlighted>
              <mat-icon matChipAvatar>looks_two</mat-icon>
              14 Angular 20 features
            </mat-chip>
            <mat-chip highlighted>
              <mat-icon matChipAvatar>looks_3</mat-icon>
              12 Angular 21 features
            </mat-chip>
          </mat-chip-set>
        </div>
      </header>

      @for (group of navGroups; track group.version) {
        <section class="version-section">
          <h2>
            <span class="version-badge" [class]="group.version">{{ group.label }}</span>
          </h2>
          <div class="feature-grid">
            @for (item of group.items; track item.route) {
              <mat-card
                class="feature-card"
                appearance="outlined"
                [routerLink]="item.route"
              >
                <mat-card-header>
                  <mat-card-title>{{ item.label }}</mat-card-title>
                </mat-card-header>
                <mat-card-actions align="end">
                  <button mat-button color="primary">
                    View Demo
                    <mat-icon>arrow_forward</mat-icon>
                  </button>
                </mat-card-actions>
              </mat-card>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: `
    .hero {
      text-align: center;
      padding: 48px 0 32px;
    }

    h1 {
      font-size: 36px;
      font-weight: 300;
      margin: 0 0 16px;
    }

    .hero-subtitle {
      font-size: 16px;
      color: var(--mat-sys-on-surface-variant);
      max-width: 700px;
      margin: 0 auto 24px;
      line-height: 1.6;
    }

    .hero-stats {
      display: flex;
      justify-content: center;
    }

    .version-section {
      margin-bottom: 40px;
    }

    .version-section h2 {
      font-size: 24px;
      font-weight: 400;
      margin: 0 0 20px;
    }

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 16px;
    }

    .feature-card {
      cursor: pointer;
      transition: box-shadow 0.2s;

      &:hover {
        box-shadow: var(--mat-sys-level2);
      }
    }

    mat-card-title {
      font-size: 15px !important;
    }
  `,
})
export class Home {
  protected readonly navGroups = NAV_GROUPS;
}
