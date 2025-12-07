import axios from "axios";
import { MoviesResp } from "./types/response.types";
import { Movie } from "./types";

export async function getPopularMovies({
  page,
}: {
  page: number;
}): Promise<MoviesResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/popular?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

export async function getTopRatedMovies({
  page,
}: {
  page: number;
}): Promise<MoviesResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/top_rated?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

export async function getUpcomingMovies({
  page,
}: {
  page: number;
}): Promise<MoviesResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/upcoming?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

export async function searchForMovie({
  term,
}: {
  term: string;
}): Promise<MoviesResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/search/movie?api_key=${process.env.MOVIES_API_KEY}&query=${term}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

export async function getNowPlayingMovies({
  page,
}: {
  page: number;
}): Promise<MoviesResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/now_playing?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

export async function getMovieDetails({
  movieId,
}: {
  movieId: string;
}): Promise<Movie | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/${movieId}?api_key=${process.env.MOVIES_API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
