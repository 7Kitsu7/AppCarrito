import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'catalogo',
    pathMatch: 'full'
  },
  {
    path: 'catalogo',
    loadComponent: () => import('./catalogo/catalogo.page').then((m) => m.CatalogoPage)
  },
  {
    path: 'carrito', 
    loadComponent: () => import('./carrito/carrito.page').then((m) => m.CarritoPage)
  }
]; 