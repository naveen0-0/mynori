import { searchForMovie } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

export default async function MovieSearch() {
  const data = await searchForMovie({ term: "spiderman" });

  console.log(7, "data", data);

  return (
    <div>
      <div className="relative">
        <Search className="text-slate-100 absolute left-4 top-1/2 transform-[translate(0%,-50%)]" />

        <input
          type="text"
          placeholder="Search for a movie"
          className="bg-slate-900 w-full pl-12 pr-6 py-4 rounded-full text-slate-200 outline-none placeholder:text-slate-100"
        />
      </div>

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
