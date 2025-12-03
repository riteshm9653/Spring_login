import { Routes } from '@angular/router';
import { AuthComponent } from './pages/auth/auth.ts';
// import { DashboardComponent } from './pages/dashboard/dashboard.ts';

import { DashboardComponent } from './pages/auth/auth';
export const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  { path: 'auth', component: AuthComponent },
  { path: 'dashboard', component: DashboardComponent },
];
