import { getPeopleList } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";
import MoviesSearch from "@/app/ui/components/MoviesSearch";

export default async function People({
  searchParams,
}: {
  searchParams: Promise<{ term?: string }>;
}) {
  const { term } = await searchParams;
  const searchTerm = term || "gosling";
  const peopleList = await getPeopleList({ searchTerm });

  if (!peopleList) {
    return <>No One with that name.</>;
  }

  return (
    <div>
      <MoviesSearch searchTerm={searchTerm} baseUrl="/people" />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4 mt-4">
        {peopleList?.results.map((person, index) => (
          <Link
            href={`/person/${person.id}`}
            key={index}
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: "9/16" }}
          >
            {person.profile_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/original${person.profile_path}`}
                alt={person.name}
                className="rounded-lg object-cover hover:scale-120 transition-all"
                fill
                title={person.name}
              />
            ) : (
              <div title={person.name}>Poster Unavailable</div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
