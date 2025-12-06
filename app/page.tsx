import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-slate-600 min-h-screen">
      <div>
        <Link href="/movies">Movies</Link>
        <div>Bunch of movies</div>
      </div>

      <div>
        <Link href="/tv">Tv Shows</Link>
        <div>Bunch of Tv Shows</div>
      </div>

      <div>
        <Link href="/people">People</Link>
        <div>Bunch of People</div>
      </div>
    </div>
  );
}
