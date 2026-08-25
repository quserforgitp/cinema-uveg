import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe, SlicePipe } from '@angular/common';
import { MovieService } from '../../services/movie';
import { Movie } from '../../models/movie';

@Component({
  imports: [RouterLink, DecimalPipe, SlicePipe],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit {
  private readonly movieService = inject(MovieService);

  // Signal para almacenar el arreglo de películas de manera reactiva
  readonly movies = signal<Movie[]>([]);

  ngOnInit(): void {
    // Nos suscribimos a la petición HTTP y guardamos los resultados en el signal
    this.movieService.getTopRatedMovies().subscribe({
      next: (response) => this.movies.set(response.results),
      error: (err) => console.error('Error al cargar la lista:', err),
    });
  }
}

