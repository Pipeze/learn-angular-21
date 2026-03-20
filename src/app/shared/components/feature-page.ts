import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-feature-page',
  imports: [MatButtonModule, MatIconModule, MatChipsModule],
  template: `
    <div class="content-container">
      <header class="feature-header">
        <div class="title-row">
          <h1>{{ title() }}</h1>
          <span class="version-badge" [class]="version()">Angular {{ versionLabel() }}</span>
        </div>
        @if (docsUrl()) {
          <a
            mat-stroked-button
            [href]="docsUrl()"
            target="_blank"
            rel="noopener"
            class="docs-link"
          >
            <mat-icon>open_in_new</mat-icon>
            Official Docs
          </a>
        }
      </header>

      <section class="feature-section">
        <h2>What Changed</h2>
        <ng-content select="[explanation]" />
      </section>

      <section class="feature-section">
        <h2>Live Demo</h2>
        <ng-content select="[demo]" />
      </section>

      <section class="feature-section">
        <h2>Source Code</h2>
        <ng-content select="[source]" />
      </section>

      <section class="feature-section">
        <h2>Key Takeaways</h2>
        <ng-content select="[takeaways]" />
      </section>
    </div>
  `,
  styles: `
    .feature-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 32px;
      flex-wrap: wrap;
      gap: 16px;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    h1 {
      font-size: 28px;
      font-weight: 400;
      margin: 0;
    }

    h2 {
      font-size: 20px;
      font-weight: 500;
      margin: 0 0 16px;
      color: var(--mat-sys-on-surface);
    }

    .feature-section {
      margin-bottom: 32px;
    }

    .docs-link mat-icon {
      margin-right: 4px;
      font-size: 18px;
      width: 18px;
      height: 18px;
    }
  `,
})
export class FeaturePage {
  readonly title = input.required<string>();
  readonly version = input.required<'v19' | 'v20' | 'v21'>();
  readonly docsUrl = input<string>();

  protected versionLabel(): string {
    return this.version() === 'v19' ? '19' : this.version() === 'v20' ? '20' : '21';
  }
}
