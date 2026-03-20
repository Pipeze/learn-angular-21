import { Component, input, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Clipboard } from '@angular/cdk/clipboard';
import { inject } from '@angular/core';

@Component({
  selector: 'app-code-viewer',
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatTooltipModule],
  template: `
    <div class="code-viewer">
      <div class="code-header">
        <span class="code-label">{{ label() }}</span>
        <button
          mat-icon-button
          (click)="copyCode()"
          [matTooltip]="copied() ? 'Copied!' : 'Copy code'"
          data-testid="copy-code"
        >
          <mat-icon>{{ copied() ? 'check' : 'content_copy' }}</mat-icon>
        </button>
      </div>
      <pre><code>{{ code() }}</code></pre>
    </div>
  `,
  styles: `
    .code-viewer {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 16px;
    }

    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 4px 8px 4px 16px;
      background-color: var(--mat-sys-surface-container-high);
      border-bottom: 1px solid var(--mat-sys-outline-variant);
    }

    .code-label {
      font-size: 13px;
      font-weight: 500;
      color: var(--mat-sys-on-surface-variant);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    pre {
      margin: 0;
      border: none;
      border-radius: 0;
    }
  `,
})
export class CodeViewer {
  private readonly clipboard = inject(Clipboard);

  readonly code = input.required<string>();
  readonly label = input<string>('TypeScript');
  protected readonly copied = signal(false);

  protected copyCode(): void {
    this.clipboard.copy(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
