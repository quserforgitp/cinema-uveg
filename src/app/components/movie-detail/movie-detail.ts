import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe, SlicePipe } from '@angular/common';
import { MovieService } from '../../services/movie';
import { Movie } from '../../models/movie';

@Component({
  imports: [RouterLink, DecimalPipe, SlicePipe],
  selector: 'app-movie-detail',
  styleUrl: './movie-detail.css',
  templateUrl: './movie-detail.html',
})
export class MovieDetail implements OnInit {
  private readonly movieService = inject(MovieService);

  // Recibe el parámetro ':id' de la ruta
  readonly id = input.required<string>();

  // Signal que inicia vacío y luego guarda el objeto de la película
  readonly movie = signal<Movie | null>(null);

  ngOnInit(): void {
    this.movieService.getMovieDetails(this.id()).subscribe({
      next: (data) => this.movie.set(data),
      error: (err) => console.error('Error al cargar detalle:', err),
    });
  }
}
