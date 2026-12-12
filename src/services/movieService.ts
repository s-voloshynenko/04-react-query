import axios from 'axios';
import type { Movie } from '../types/movie';

export interface FetchMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const BASE_URL = 'https://api.themoviedb.org/3';

interface FetchMoviesParams {
  query: string;
  page: number;
}

export async function fetchMovies({
  query,
  page,
}: FetchMoviesParams): Promise<FetchMoviesResponse> {
  const { data } = await axios.get<FetchMoviesResponse>(
    `${BASE_URL}/search/movie`,
    {
      params: { query, page },
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
  );
  return data;
}

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export function getImageUrl(
  path: string | null,
  size: 'w500' | 'original'
): string {
  if (path) return `${IMAGE_BASE_URL}/${size}${path}`;
  return size === 'w500' ? '/no-poster.svg' : '/no-backdrop.svg';
}
