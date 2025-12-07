import { MovieSummary } from "@/app/lib/types";

export interface MoviesResp {
  page: number;
  total_pages: number;
  total_results: number;
  results: MovieSummary[];
}
