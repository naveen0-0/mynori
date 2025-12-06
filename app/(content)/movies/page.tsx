import Link from "next/link";

export default function Movies() {
  return (
    <div className="bg-slate-600 min-h-screen">
      <div>
        <div>Movies</div>

        <details>
          <summary>Categories</summary>
          <nav>
            <ul>
              <li>
                <Link href="/movies/popular">Popular</Link>
              </li>
              <li>
                <Link href="/movies/top-rated">Top Rated</Link>
              </li>
              <li>
                <Link href="/movies/now-playing">Now playing</Link>
              </li>
              <li>
                <Link href="/movies/upcoming">Upcoming</Link>
              </li>
              <li>
                <Link href="/movies/search">Search</Link>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </div>
  );
}
