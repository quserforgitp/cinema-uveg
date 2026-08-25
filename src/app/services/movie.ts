import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie, MovieResponse } from '../models/movie';
import { environment } from '../../environments/environment.development';

@Service()
export class MovieService {
  // Inyección de dependencias moderna
  private readonly http = inject(HttpClient);

  // URL base de la API de TMDB
  private readonly apiUrl = environment.apiURL;

  // Configuración de los encabezados (Headers)
  // Solo se envía el token de autorización; Content-Type no aplica en peticiones GET
  private readonly headers = new HttpHeaders({
    Authorization: `Bearer ${environment.apiKey}`,
  });


  /**
   * Obtiene la lista de las películas mejor valoradas (Top Rated)
   * Realiza una petición GET al endpoint /movie/top_rated
   */
  getTopRatedMovies(): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(`${this.apiUrl}/movie/top_rated?language=es-MX&page=1`, {
      headers: this.headers,
    });
  }

  /**
   * Obtiene los detalles específicos de una película mediante su ID
   * Realiza una petición GET al endpoint /movie/{id}
   */
  getMovieDetails(id: string): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/movie/${id}?language=es-MX`, {
      headers: this.headers,
    });
  }
}
