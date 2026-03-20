import { Component, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from '../services/theme.service';
import { NAV_GROUPS, NavGroup } from '../services/navigation';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatExpansionModule,
    MatBadgeModule,
    MatTooltipModule,
  ],
  template: `
    <mat-sidenav-container class="shell-container">
      <mat-sidenav
        #sidenav
        [mode]="isMobile() ? 'over' : 'side'"
        [opened]="!isMobile()"
        class="shell-sidenav"
      >
        <div class="sidenav-header">
          <a routerLink="/" class="logo-link" (click)="onNavClick()">
            <mat-icon class="logo-icon">school</mat-icon>
            <span class="logo-text">Angular Feature Catalog</span>
          </a>
        </div>

        <mat-accordion multi displayMode="flat">
          @for (group of navGroups; track group.version) {
            <mat-expansion-panel [expanded]="true">
              <mat-expansion-panel-header>
                <mat-panel-title>
                  <span class="version-badge" [class]="group.version">{{ group.label }}</span>
                  <span class="item-count">{{ group.items.length }}</span>
                </mat-panel-title>
              </mat-expansion-panel-header>

              <mat-nav-list dense>
                @for (item of group.items; track item.route) {
                  <a
                    mat-list-item
                    [routerLink]="item.route"
                    routerLinkActive="active-link"
                    (click)="onNavClick()"
                  >
                    {{ item.label }}
                  </a>
                }
              </mat-nav-list>
            </mat-expansion-panel>
          }
        </mat-accordion>
      </mat-sidenav>

      <mat-sidenav-content class="shell-content">
        <mat-toolbar color="primary" class="shell-toolbar">
          <button
            mat-icon-button
            (click)="sidenav.toggle()"
            matTooltip="Toggle navigation"
            data-testid="menu-toggle"
          >
            <mat-icon>menu</mat-icon>
          </button>

          <span class="toolbar-title">Angular 19–21 Feature Catalog</span>
          <span class="spacer"></span>

          <span class="version-badge v21">v21</span>

          <button
            mat-icon-button
            (click)="themeService.toggle()"
            [matTooltip]="themeService.isDark() ? 'Switch to light mode' : 'Switch to dark mode'"
            data-testid="theme-toggle"
          >
            <mat-icon>{{ themeService.isDark() ? 'light_mode' : 'dark_mode' }}</mat-icon>
          </button>
        </mat-toolbar>

        <main class="main-content">
          <router-outlet />
        </main>

        <footer class="shell-footer">
          <span>Angular Feature Catalog — Built with Angular 21 & Material 3</span>
        </footer>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    .shell-container {
      height: 100%;
    }

    .shell-sidenav {
      width: 280px;
      border-right: 1px solid var(--mat-sys-outline-variant);
    }

    .sidenav-header {
      padding: 16px;
      border-bottom: 1px solid var(--mat-sys-outline-variant);
    }

    .logo-link {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: var(--mat-sys-on-surface);
    }

    .logo-icon {
      color: var(--mat-sys-primary);
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .logo-text {
      font-size: 16px;
      font-weight: 500;
    }

    .item-count {
      margin-left: auto;
      background-color: var(--mat-sys-surface-container-high);
      color: var(--mat-sys-on-surface-variant);
      border-radius: 10px;
      padding: 0 8px;
      font-size: 12px;
      min-width: 20px;
      text-align: center;
    }

    .active-link {
      background-color: var(--mat-sys-secondary-container) !important;
      color: var(--mat-sys-on-secondary-container) !important;
      border-radius: 8px;
    }

    .shell-toolbar {
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .toolbar-title {
      margin-left: 8px;
      font-size: 18px;
      font-weight: 400;
    }

    .spacer {
      flex: 1 1 auto;
    }

    .main-content {
      min-height: calc(100vh - 64px - 48px);
    }

    .shell-footer {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 12px 24px;
      border-top: 1px solid var(--mat-sys-outline-variant);
      color: var(--mat-sys-on-surface-variant);
      font-size: 13px;
    }

    mat-expansion-panel {
      box-shadow: none !important;
      border-radius: 0 !important;
    }

    ::ng-deep .mat-expansion-panel-body {
      padding: 0 8px 8px !important;
    }
  `,
})
export class Shell {
  protected readonly themeService = inject(ThemeService);
  protected readonly navGroups: NavGroup[] = NAV_GROUPS;
  private readonly sidenav = viewChild<MatSidenav>('sidenav');

  private readonly breakpointObserver = inject(BreakpointObserver);
  protected readonly isMobile = toSignal(
    this.breakpointObserver.observe([Breakpoints.Handset]).pipe(map(result => result.matches)),
    { initialValue: false }
  );

  protected onNavClick(): void {
    if (this.isMobile()) {
      this.sidenav()?.close();
    }
  }
}
