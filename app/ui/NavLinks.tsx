import Link from "next/link";
import React from "react";

const NavLinks = () => {
  return (
    <div>
      <Link href="/">Mynori</Link>
      <nav>
        <ul>
          <li>
            <Link href="/movies">Movies</Link>
          </li>
          <li>
            <Link href="/tv">Tv Shows</Link>
          </li>
          <li>
            <Link href="/people">People</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavLinks;
