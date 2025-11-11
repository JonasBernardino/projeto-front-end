import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Equipe } from './pages/equipe/equipe';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'equipe',
    component: Equipe,
  },
];
