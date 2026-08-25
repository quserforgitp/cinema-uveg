import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { MovieDetail } from './components/movie-detail/movie-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'movies', pathMatch: 'full' },
  { path: 'movies', component: MovieList, title: 'Top Películas | Cinema UVEG' },
  { path: 'movies/:id', component: MovieDetail, title: 'Detalle | Cinema UVEG' },
];
