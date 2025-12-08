import axios from "axios";
import {
  MoviesResp,
  PeopleResp,
  TvCredits,
  TvShowsResp,
} from "./types/response.types";
import { Movie, TvShow } from "./types";

// --------------------------- Movies ----------------------------------------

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

export async function searchForMovie(
  term: string
): Promise<MoviesResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/search/movie?api_key=${process.env.MOVIES_API_KEY}&query=${term}`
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
// --------------------------- TV ----------------------------------------
export async function getPopularTvShows({
  page,
}: {
  page: number;
}): Promise<TvShowsResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/tv/popular?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching tv shows:", error);
  }
}

export async function getTopRatedTvShows({
  page,
}: {
  page: number;
}): Promise<TvShowsResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/tv/top_rated?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching tv shows:", error);
  }
}

export async function getOnTheAirTvShows({
  page,
}: {
  page: number;
}): Promise<TvShowsResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/tv/on_the_air?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching tv shows:", error);
  }
}

export async function searchForTvShow(
  term: string
): Promise<TvShowsResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/search/tv?api_key=${process.env.MOVIES_API_KEY}&query=${term}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

export async function getTvDetails({
  tvId,
}: {
  tvId: string;
}): Promise<TvShow | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/tv/${tvId}?api_key=${process.env.MOVIES_API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}

export async function getTvCredits({
  tvId,
}: {
  tvId: string;
}): Promise<TvCredits | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/tv/${tvId}/credits?api_key=${process.env.MOVIES_API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}

// --------------------------- People ----------------------------------------
export async function getPeopleList({
  searchTerm,
}: {
  searchTerm: string;
}): Promise<PeopleResp | undefined> {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/search/person?api_key=${process.env.MOVIES_API_KEY}&query=${searchTerm}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}
