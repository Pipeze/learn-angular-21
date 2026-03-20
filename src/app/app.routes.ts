import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
  },
  {
    path: 'v19',
    loadChildren: () => import('./features/v19/v19.routes').then(m => m.V19_ROUTES),
  },
  {
    path: 'v20',
    loadChildren: () => import('./features/v20/v20.routes').then(m => m.V20_ROUTES),
  },
  {
    path: 'v21',
    loadChildren: () => import('./features/v21/v21.routes').then(m => m.V21_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
