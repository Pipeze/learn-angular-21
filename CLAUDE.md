# Angular 19–21 Feature Catalog

## Purpose
Portfolio project demonstrating every notable feature from Angular 19, 20, and 21 — professional, comprehensive, and well-tested.

## Architecture
- **Angular 21** (standalone, zoneless by default)
- **Angular Material 3** with dark/light theme toggle (blue/gray insurance palette)
- **Vitest** for unit testing (Angular 21 default)
- **Lazy-loaded** route groups per version (v19, v20, v21)

## Project Structure
```
src/app/
├── app.ts, app.routes.ts, app.config.ts
├── core/layout/          # Shell: toolbar, sidenav, footer
├── core/services/        # ThemeService, navigation data
├── features/home/        # Landing page
├── features/v19/         # 12 Angular 19 feature demos
├── features/v20/         # 14 Angular 20 feature demos
├── features/v21/         # 12 Angular 21 feature demos
└── shared/components/    # DemoCard, CodeViewer, FeaturePage
```

## Conventions
- **Component files**: `feature-name.ts` (Angular 21 style guide — no `.component` suffix)
- **Class names**: PascalCase without `Component` suffix (e.g., `LinkedSignalDemo`)
- **Selectors**: `app-feature-name-demo`
- **Templates**: Inline for small components, separate `.html` for large ones
- **Styles**: Inline SCSS
- **Feature pages**: Use `<app-feature-page>` wrapper with `[explanation]`, `[demo]`, `[source]`, `[takeaways]` content slots

## Commands
- `npm start` — dev server on localhost:4200
- `npm test` — run Vitest unit tests via `ng test`
- `npm run build` — production build

## Testing
- **Runner**: Vitest via `@angular/build:unit-test`
- Use `data-testid` attributes for selectors
- AAA pattern (Arrange, Act, Assert)
- `fixture.whenStable()` for async operations
- Each feature gets at least one `.spec.ts`

## Branch Strategy
- `main` — scaffold + navigation + all merged features
- `feature/v19-xxx` — individual v19 feature branches
- `feature/v20-xxx` — individual v20 feature branches
- `feature/v21-xxx` — individual v21 feature branches

## Theme
- Light mode: default
- Dark mode: toggle in toolbar
- Uses Material 3 system variables (`--mat-sys-*`)
- Version badges: green (v19), blue (v20), purple (v21)
