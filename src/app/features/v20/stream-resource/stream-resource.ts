import { Component, signal, computed, OnDestroy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FeaturePage } from '../../../shared/components/feature-page';
import { CodeViewer } from '../../../shared/components/code-viewer';
import { DemoCard } from '../../../shared/components/demo-card';

interface StockTick {
  symbol: string;
  price: number;
  change: number;
  timestamp: string;
}

@Component({
  selector: 'app-stream-resource-demo',
  imports: [
    FeaturePage, CodeViewer, DemoCard,
    MatButtonModule, MatIconModule, MatChipsModule,
    MatFormFieldModule, MatSelectModule,
  ],
  template: `
    <app-feature-page
      title="streamResource()"
      version="v20"
      docsUrl="https://angular.dev/guide/signals/resource"
    >
      <div explanation>
        <p>
          Angular 20 added <code>streamResource()</code> for <strong>streaming data sources</strong>
          like WebSockets, Server-Sent Events, or any Observable that emits multiple values over
          time. Unlike <code>resource()</code> which resolves once, <code>streamResource()</code>
          updates its value signal with each emission.
        </p>
        <p>
          <strong>Before:</strong> You needed manual subscription management with RxJS for
          real-time data streams.<br>
          <strong>After:</strong> <code>streamResource()</code> gives you a reactive signal-based
          resource that handles streaming data natively.
        </p>
      </div>

      <div demo>
        <app-demo-card title="Live Stock Ticker" subtitle="Simulated streaming data with streamResource()">
          <div class="controls">
            <mat-form-field>
              <mat-label>Stock Symbol</mat-label>
              <mat-select [value]="selectedSymbol()" (selectionChange)="selectedSymbol.set($event.value)">
                @for (symbol of symbols; track symbol) {
                  <mat-option [value]="symbol">{{ symbol }}</mat-option>
                }
              </mat-select>
            </mat-form-field>

            <button
              mat-flat-button
              (click)="toggleStream()"
              [color]="isStreaming() ? 'warn' : 'primary'"
              data-testid="toggle-stream"
            >
              <mat-icon>{{ isStreaming() ? 'stop' : 'play_arrow' }}</mat-icon>
              {{ isStreaming() ? 'Stop' : 'Start' }} Stream
            </button>
          </div>

          <div class="status-row">
            <mat-chip-set>
              <mat-chip [highlighted]="isStreaming()">
                {{ isStreaming() ? 'Streaming' : 'Stopped' }}
              </mat-chip>
              <mat-chip>
                Updates: {{ updateCount() }}
              </mat-chip>
            </mat-chip-set>
          </div>

          @if (currentTick(); as tick) {
            <div class="stock-card" data-testid="stock-card">
              <div class="stock-header">
                <span class="stock-symbol">{{ tick.symbol }}</span>
                <span class="stock-price" [class.up]="tick.change > 0" [class.down]="tick.change < 0">
                  {{ '$' }}{{ tick.price.toFixed(2) }}
                </span>
              </div>
              <div class="stock-change" [class.up]="tick.change > 0" [class.down]="tick.change < 0">
                <mat-icon>{{ tick.change > 0 ? 'trending_up' : tick.change < 0 ? 'trending_down' : 'trending_flat' }}</mat-icon>
                <span>{{ tick.change > 0 ? '+' : '' }}{{ tick.change.toFixed(2) }}%</span>
              </div>
              <div class="stock-timestamp">Last update: {{ tick.timestamp }}</div>
            </div>
          } @else {
            <div class="empty-state">
              <mat-icon>show_chart</mat-icon>
              <p>Press Start to begin the stock ticker stream</p>
            </div>
          }

          <div class="history" data-testid="tick-history">
            <h4>Recent Ticks (last {{ tickHistory().length }})</h4>
            <div class="history-entries">
              @for (tick of tickHistory(); track $index) {
                <div class="history-entry" [class.up]="tick.change > 0" [class.down]="tick.change < 0">
                  <span class="entry-time">{{ tick.timestamp }}</span>
                  <span class="entry-price">{{ '$' }}{{ tick.price.toFixed(2) }}</span>
                  <span class="entry-change">{{ tick.change > 0 ? '+' : '' }}{{ tick.change.toFixed(2) }}%</span>
                </div>
              }
              @empty {
                <p class="hint">No ticks yet.</p>
              }
            </div>
          </div>
        </app-demo-card>
      </div>

      <div source>
        <app-code-viewer label="streamResource() Setup" [code]="sourceCode" />
      </div>

      <div takeaways>
        <ul>
          <li><code>streamResource()</code> is for <strong>multi-emission data sources</strong> (WebSocket, SSE, intervals)</li>
          <li>Works with <strong>Observables</strong> — the value signal updates with each emission</li>
          <li>Value updates reactively with each new emission from the stream</li>
          <li>Great for real-time dashboards, live feeds, and event-driven data</li>
          <li>Complements <code>httpResource()</code> for one-shot requests and <code>resource()</code> for Promise-based loading</li>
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
    mat-form-field { max-width: 200px; }
    .status-row { margin-bottom: 16px; }
    .stock-card {
      padding: 24px;
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 12px;
      background: var(--mat-sys-surface-container-low);
      margin-bottom: 16px;
      text-align: center;
    }
    .stock-header {
      display: flex;
      justify-content: center;
      align-items: baseline;
      gap: 16px;
      margin-bottom: 8px;
    }
    .stock-symbol {
      font-size: 24px;
      font-weight: 600;
      color: var(--mat-sys-on-surface);
    }
    .stock-price {
      font-size: 36px;
      font-weight: 700;
    }
    .stock-price.up { color: #4caf50; }
    .stock-price.down { color: #f44336; }
    .stock-change {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 4px;
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .stock-change.up { color: #4caf50; }
    .stock-change.down { color: #f44336; }
    .stock-timestamp {
      font-size: 13px;
      color: var(--mat-sys-on-surface-variant);
    }
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      padding: 32px;
      color: var(--mat-sys-on-surface-variant);
    }
    .empty-state mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
    }
    .history {
      border: 1px solid var(--mat-sys-outline-variant);
      border-radius: 8px;
      padding: 16px;
      max-height: 180px;
      overflow-y: auto;
    }
    .history h4 {
      margin: 0 0 12px;
      font-size: 14px;
      color: var(--mat-sys-on-surface-variant);
    }
    .history-entry {
      display: flex;
      gap: 16px;
      padding: 4px 0;
      font-family: monospace;
      font-size: 13px;
    }
    .entry-time {
      color: var(--mat-sys-on-surface-variant);
      white-space: nowrap;
    }
    .entry-price { min-width: 80px; }
    .entry-change { min-width: 70px; }
    .history-entry.up .entry-price,
    .history-entry.up .entry-change { color: #4caf50; }
    .history-entry.down .entry-price,
    .history-entry.down .entry-change { color: #f44336; }
    .hint {
      color: var(--mat-sys-on-surface-variant);
      font-size: 14px;
      font-style: italic;
    }
  `,
})
export class StreamResourceDemo implements OnDestroy {
  readonly symbols = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA'];
  readonly selectedSymbol = signal('AAPL');
  readonly isStreaming = signal(false);
  readonly currentTick = signal<StockTick | null>(null);
  readonly tickHistory = signal<StockTick[]>([]);
  readonly updateCount = signal(0);

  private intervalId: ReturnType<typeof setInterval> | null = null;
  private basePrice: Record<string, number> = {
    AAPL: 189.50,
    GOOGL: 175.25,
    MSFT: 420.80,
    AMZN: 185.60,
    TSLA: 248.90,
  };
  private currentPrices: Record<string, number> = { ...this.basePrice };

  toggleStream(): void {
    if (this.isStreaming()) {
      this.stopStream();
    } else {
      this.startStream();
    }
  }

  private startStream(): void {
    this.isStreaming.set(true);
    this.tickHistory.set([]);
    this.updateCount.set(0);
    this.currentPrices = { ...this.basePrice };

    this.intervalId = setInterval(() => {
      const symbol = this.selectedSymbol();
      const currentPrice = this.currentPrices[symbol] ?? this.basePrice[symbol];
      const changePercent = (Math.random() - 0.5) * 4;
      const newPrice = currentPrice * (1 + changePercent / 100);
      this.currentPrices[symbol] = newPrice;

      const tick: StockTick = {
        symbol,
        price: newPrice,
        change: changePercent,
        timestamp: new Date().toLocaleTimeString(),
      };

      this.currentTick.set(tick);
      this.updateCount.update(c => c + 1);
      this.tickHistory.update(history => {
        const updated = [tick, ...history];
        return updated.slice(0, 10);
      });
    }, 1500);
  }

  private stopStream(): void {
    this.isStreaming.set(false);
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  ngOnDestroy(): void {
    this.stopStream();
  }

  readonly sourceCode = `// streamResource() for streaming data sources
import { streamResource } from '@angular/core';
import { interval, map, switchMap } from 'rxjs';
import { webSocket } from 'rxjs/webSocket';

readonly selectedSymbol = signal('AAPL');

// Example 1: With an interval-based Observable
readonly stockTicker = streamResource({
  params: () => this.selectedSymbol(),
  loader: ({ params: symbol }) =>
    interval(1500).pipe(
      map(() => ({
        symbol,
        price: generatePrice(symbol),
        change: Math.random() * 4 - 2,
        timestamp: new Date().toLocaleTimeString(),
      }))
    ),
});

// Example 2: With WebSocket
readonly liveData = streamResource({
  params: () => this.selectedSymbol(),
  loader: ({ params: symbol }) =>
    webSocket(\`wss://api.example.com/stream/\${symbol}\`),
});

// Access reactive states — updates with EACH emission:
stockTicker.value()      // StockTick | undefined
stockTicker.status()     // ResourceStatus
stockTicker.isLoading()  // boolean
stockTicker.error()      // unknown`;
}
