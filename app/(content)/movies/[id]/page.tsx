import { getMovieDetails } from "@/app/lib/data";
import Image from "next/image";
import dayjs from "@/app/lib/date";
import companyimg from "@/public/office-building.png";
import BackLink from "@/app/ui/components/BackLink";

export default async function FullMovie({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const movieId = (await params).id;
  const movie = await getMovieDetails({ movieId });

  if (!movie) {
    return <div>Movie Details Unavailable.</div>;
  }

  const movieDuration = dayjs.duration(movie.runtime, "minutes");
  const formattedDuration = `${movieDuration.hours()}h ${movieDuration.minutes()}mins`;

  return (
    <div>
      <div className="relative">
        <BackLink />

        {movie.backdrop_path ? (
          <div className="relative w-full h-[600px]">
            <Image
              src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
              alt="Poster"
              fill
              className="object-cover rounded-xl"
            />
          </div>
        ) : (
          <p title={movie.title}>Poster Unavailable</p>
        )}
      </div>

      <a
        href={movie.homepage}
        target="_blank"
        className="text-[40px] font-bold mt-10px text-[#6495ed] hover:underline"
      >
        {movie.title}
      </a>

      {movie.tagline && <p>{movie.tagline}</p>}

      <div className="flex gap-2.5 flex-wrap items-center my-5">
        {movie.genres.map((genre, index) => (
          <div
            key={index}
            className="text-center py-2 px-3.5 rounded-full text-[0.875rem] bg-slate-700 text-slate-300"
          >
            {genre.name}
          </div>
        ))}
      </div>

      <div>{movie.overview}</div>

      {/* Budgets */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5 my-5">
        <div className="bg-slate-700 p-4 rounded-lg">
          <div className="text-slate-200">BUDGET</div>
          <div className="text-2xl text-orange-500">
            ${movie.budget.toLocaleString("en-US")}
          </div>
        </div>

        <div className="bg-slate-700 p-4 rounded-lg">
          <div className="text-slate-200">REVENUE</div>
          <div className="text-2xl text-orange-500 break-all">
            ${movie.revenue.toLocaleString("en-US")}
          </div>
        </div>

        <div className="bg-slate-700 p-4 rounded-lg">
          <div className="text-slate-200">RELEASE DATE</div>
          <div className="text-2xl text-orange-500">
            {dayjs(movie.release_date).format("MMM Do YYYY")}
          </div>
        </div>

        <div className="bg-slate-700 p-4 rounded-lg">
          <div className="text-slate-200">RUNTIME</div>
          <div className="text-2xl text-orange-500">{formattedDuration}</div>
        </div>
      </div>

      {/* Production companies */}
      <div className="text-2xl mb-4 font-medium text-slate-900">
        Production Companies
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">
        {movie.production_companies.map((company, index) => (
          <div
            key={index}
            title={company.name}
            className="bg-slate-700 rounded-lg p-4 flex flex-col gap-2 items-center justify-center"
          >
            <div className="flex-1 flex justify-center items-center">
              {company.logo_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/original${company.logo_path}`}
                  alt="Company logo"
                  width={100}
                  height={100}
                  className="invert dark:invert-0"
                />
              ) : (
                <Image
                  src={companyimg}
                  alt="Placeholder Image"
                  width={80}
                  height={100}
                />
              )}
            </div>

            <div className="text-lg text-center line-clamp-1 text-slate-300 font-medium text-[20px]">
              {company.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
