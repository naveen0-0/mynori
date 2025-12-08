import { getOnTheAirTvShows } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";

export default async function OnTheAir() {
  const data = await getOnTheAirTvShows({ page: 1 });

  if (!data) {
    return <div>No Tv Shows to Show</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <Link href={`/tv/${data.results[0].id}`} className="h-[400px] relative">
        <Image
          src={`https://image.tmdb.org/t/p/original${data.results[0].backdrop_path}`}
          alt="Poster"
          fill
          className="object-cover rounded-xl"
        />
      </Link>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        {data?.results?.map((tv_show, index) => {
          if (index !== 0) {
            return (
              <Link
                key={index}
                title={tv_show.name}
                className="h-[250px] relative"
                href={`/tv/${tv_show.id}`}
              >
                <Image
                  src={`https://image.tmdb.org/t/p/original${tv_show.poster_path}`}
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
