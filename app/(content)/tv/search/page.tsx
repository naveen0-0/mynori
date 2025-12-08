import { searchForTvShow } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";
import MoviesSearch from "@/app/ui/components/MoviesSearch";

export default async function TvShowsSearch({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>;
}) {
  const { term } = await searchParams;
  const queryTerm = term || "breaking";
  const data = await searchForTvShow(queryTerm);

  return (
    <div>
      <MoviesSearch searchTerm={queryTerm} baseUrl="/tv/search" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 mt-4">
        {data?.results.map((tv_show, index) => (
          <Link
            href={`/tv/${tv_show.id}`}
            key={index}
            className="relative w-full h-[200px]"
          >
            {tv_show.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/original${tv_show.poster_path}`}
                alt={tv_show.name}
                className="rounded-lg"
                fill
                title={tv_show.name}
              />
            ) : (
              <div title={tv_show.name}>Poster Unavailable</div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
