import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'food-order',
    pathMatch: 'full',
  },
  {
    path: 'food-order',
    loadComponent: () => import('./food-order/food-order.page').then( m => m.FoodOrderPage)
  },
];