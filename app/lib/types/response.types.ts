import {
  CastMember,
  CrewMember,
  MovieSummary,
  TvShowSummary,
} from "@/app/lib/types";

export interface MoviesResp {
  page: number;
  total_pages: number;
  total_results: number;
  results: MovieSummary[];
}
export interface TvShowsResp {
  page: number;
  total_pages: number;
  total_results: number;
  results: TvShowSummary[];
}

export interface TvCredits {
  cast: CastMember[];
  crew: CrewMember[];
  id: number;
}
