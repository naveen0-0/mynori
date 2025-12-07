import { getNowPlayingMovies } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";

export default async function NowPlaying() {
  const data = await getNowPlayingMovies({ page: 1 });

  if (!data) {
    return <div>No Movies to Show</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <Link
        href={`/movies/${data.results[0].id}`}
        className="h-[400px] relative"
      >
        <Image
          src={`https://image.tmdb.org/t/p/original${data.results[0].backdrop_path}`}
          alt="Poster"
          fill
          className="object-cover rounded-xl"
        />
      </Link>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        {data?.results?.map((movie, index) => {
          if (index !== 0) {
            return (
              <Link
                key={index}
                title={movie.title}
                className="h-[250px] relative"
                href={`/movies/${movie.id}`}
              >
                <Image
                  src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                  alt="BackDrop"
                  fill
                  className="object-cover rounded-xl"
                />
              </Link>
            );
          }
        })}
      </div>
    </div>
  );
}
