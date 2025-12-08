import Link from "next/link";
import React from "react";

const NavLinks = () => {
  return (
    <div className="hidden bg-slate-800 p-4 md:flex flex-col gap-4 max-h-screen min-w-max overflow-auto">
      <Link href="/" className="text-3xl font-semibold text-slate-200">
        Mynori
      </Link>

      <nav>
        <ul className="flex flex-col gap-4">
          <li>
            <Link href="/movies" className="text-slate-200">
              Movies
            </Link>
          </li>
          <li>
            <Link href="/tv" className="text-slate-200">
              Tv Shows
            </Link>
          </li>
          <li>
            <Link href="/people?term=gosling" className="text-slate-200">
              People
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavLinks;
