import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'reserva',
    pathMatch: 'full'
  },
  {
    path: 'reserva',
    loadComponent: () => import('./reserva/reserva.page').then(m => m.ReservaPage)
  },
  {
    path: 'catalogo',
    loadComponent: () => import('./catalogo/catalogo.page').then(m => m.CatalogoPage)
  }
];
