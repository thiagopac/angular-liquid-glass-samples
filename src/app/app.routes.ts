import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'card', pathMatch: 'full' },
  { path: 'card', loadComponent: () => import('./pages/card-sample.component').then((m) => m.CardSampleComponent) },
  { path: 'button', loadComponent: () => import('./pages/button-sample.component').then((m) => m.ButtonSampleComponent) },
  { path: 'dropdown', loadComponent: () => import('./pages/dropdown-sample.component').then((m) => m.DropdownSampleComponent) },
  { path: 'accordion', loadComponent: () => import('./pages/accordion-sample.component').then((m) => m.AccordionSampleComponent) },
  { path: 'icons', loadComponent: () => import('./pages/icons-sample.component').then((m) => m.IconsSampleComponent) },
  { path: 'nav', loadComponent: () => import('./pages/nav-sample.component').then((m) => m.NavSampleComponent) },
  { path: 'spinner', loadComponent: () => import('./pages/spinner-sample.component').then((m) => m.SpinnerSampleComponent) },
  { path: 'toggle', loadComponent: () => import('./pages/toggle-sample.component').then((m) => m.ToggleSampleComponent) },
];
