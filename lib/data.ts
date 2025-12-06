import axios from "axios";

export async function getPopularMovies({ page }: { page: number }) {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/popular?api_key=${process.env.MOVIES_API_KEY}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
}

export async function getMovieDetails({ movieId }: { movieId: string }) {
  try {
    const response = await axios.get(
      `${process.env.MOVIES_API_BASE_URL}/movie/${movieId}?api_key=${process.env.MOVIES_API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return {};
  }
}
