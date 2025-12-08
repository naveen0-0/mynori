import { getTvCredits, getTvDetails } from "@/app/lib/data";
import Image from "next/image";
import dayjs from "@/app/lib/date";
import companyimg from "@/public/office-building.png";
import BackLink from "@/app/ui/components/BackLink";

export default async function FullMovie({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const tvId = (await params).id;
  const tv = await getTvDetails({ tvId });
  const tvCredits = await getTvCredits({ tvId });

  if (!tv) {
    return <div>Tv Details Unavailable.</div>;
  }

  return (
    <div>
      <div>
        <div className="relative" style={{ aspectRatio: "16/9" }}>
          <Image
            src={`https://image.tmdb.org/t/p/original${tv.backdrop_path}`}
            alt="BackDrop"
            fill
            className="object-contain rounded-lg"
          />
          <BackLink />
        </div>

        <div>
          <a
            href={tv.homepage}
            target="_blank"
            className="text-[2.5rem] font-bold mt-10px text-[#6495ed] hover:underline"
          >
            {tv.name}
          </a>
        </div>

        <div>{tv.tagline}</div>

        <div className="flex gap-2.5 flex-wrap items-center my-5">
          {tv.genres.map((genre, index) => (
            <div
              key={index}
              className="text-center py-2 px-3.5 rounded-full text-[0.875rem] bg-slate-700 text-slate-300"
            >
              {genre.name}
            </div>
          ))}
        </div>

        <div>{tv.overview}</div>

        <div className="text-2xl my-4 font-medium text-slate-900">
          Production Companies
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">
          {tv.production_companies.map((comp, index) => (
            <div
              key={index}
              className="bg-slate-700 rounded-lg p-4 flex flex-col gap-2 items-center justify-center"
            >
              <div className="flex-1 flex justify-center items-center">
                {comp.logo_path ? (
                  <Image
                    src={`https://image.tmdb.org/t/p/original${comp.logo_path}`}
                    alt="Company"
                    width={100}
                    height={100}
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
                {comp.name}
              </div>
            </div>
          ))}
        </div>

        {/* Networks */}
        <div className="text-2xl my-4 font-medium text-slate-900">Networks</div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">
          {tv.networks.map((network, index) => (
            <div
              key={index}
              className="bg-slate-700 rounded-lg p-4 flex flex-col gap-2 items-center justify-center"
            >
              <div className="flex-1 flex justify-center items-center">
                {network.logo_path ? (
                  <Image
                    src={`https://image.tmdb.org/t/p/original${network.logo_path}`}
                    alt="Company"
                    width={100}
                    height={100}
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
                {network.name}
              </div>
            </div>
          ))}
        </div>

        {/* Seasons */}
        <div className="text-2xl my-4 font-medium text-slate-900">Seasons</div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          {tv.seasons.map((season, index) => (
            <div key={index}>
              <div className="relative" style={{ aspectRatio: "9/16" }}>
                <Image
                  src={`https://image.tmdb.org/t/p/original${season.poster_path}`}
                  alt="Season Poster"
                  fill
                  className="object-cover rounded-t-lg"
                />
              </div>
              <div className="border-2 border-t-0 rounded-b-lg border-slate-700 py-2.5 text-lg text-center line-clamp-1 text-slate-300 font-medium">
                {season.name}
              </div>
            </div>
          ))}
        </div>

        <div className="text-2xl my-4 font-medium text-slate-900">
          Last episode to air
        </div>
        <div>
          <div className="relative h-[300px]" style={{ aspectRatio: "16/9" }}>
            <Image
              src={`https://image.tmdb.org/t/p/original${tv?.last_episode_to_air?.still_path}`}
              alt="Season Poster"
              fill
              className="object-contain rounded-lg"
            />
          </div>

          <div className="my-4 flex flex-col gap-2">
            <div className="text-2xl text-slate-900 font-medium">{`Season ${tv?.last_episode_to_air?.season_number} Episode ${tv?.last_episode_to_air?.episode_number} : ${tv?.last_episode_to_air?.name}`}</div>
            <div className="text-lg text-slate-900 font-medium">
              {tv?.last_episode_to_air?.overview}
            </div>
            <div className="text-lg text-slate-900 font-medium">
              {dayjs(tv?.last_episode_to_air?.air_date).format("MMMM Do YYYY")}
            </div>
          </div>
        </div>
      </div>

      {/* Cast */}
      <div className="text-2xl my-4 font-medium text-slate-900">Cast</div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-5">
        {tvCredits?.cast.map((cast_member, index) => (
          <div key={index}>
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "9/16" }}
            >
              {cast_member.profile_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/original${cast_member.profile_path}`}
                  alt="crew_profile_pic"
                  fill
                  className="object-cover rounded-t-lg hover:scale-120 transition-all"
                />
              ) : (
                <div>No Profile Image</div>
              )}
            </div>
            <div className="border-2 border-t-0 border-slate-700 p-2 rounded-b-lg">
              <div>{cast_member.name || cast_member.original_name}</div>
              <div>{cast_member.character}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
