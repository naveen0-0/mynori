import Link from "next/link";

export default function TV() {
  return (
    <div className="bg-slate-600 min-h-screen">
      <div>
        <div>Tv Shows</div>

        <details>
          <summary>Categories</summary>
          <nav>
            <ul>
              <li>
                <Link href="/tv/popular">Popular</Link>
              </li>
              <li>
                <Link href="/tv/top-rated">Top Rated</Link>
              </li>
              <li>
                <Link href="/tv/on-the-air">On The Air</Link>
              </li>
              <li>
                <Link href="/tv/search">Search</Link>
              </li>
            </ul>
          </nav>
        </details>
      </div>
    </div>
  );
}
