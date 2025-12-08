import { searchForMovie } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";
import MoviesSearch from "@/app/ui/components/MoviesSearch";

export default async function MovieSearch({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>;
}) {
  const { term } = await searchParams;
  const queryTerm = term || "spiderman";
  const data = await searchForMovie(queryTerm);

  return (
    <div>
      <MoviesSearch searchTerm={queryTerm} baseUrl="/movies/search" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 mt-4">
        {data?.results.map((movie, index) => (
          <Link
            href={`/movies/${movie.id}`}
            key={index}
            className="relative w-full h-[200px]"
          >
            {movie.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                alt={movie.title}
                className="rounded-lg"
                fill
                title={movie.title}
              />
            ) : (
              <div title={movie.title}>Poster Unavailable</div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
