"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  searchType: "movies" | "tv";
  searchTerm: string;
}

const MoviesSearch = ({ searchTerm, searchType }: Props) => {
  const router = useRouter();
  const [value, setValue] = useState<string>(searchTerm);

  return (
    <form
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim()) {
          router.push(`/${searchType}/search?term=${value}`);
        }
      }}
    >
      <input
        type="text"
        placeholder="Search for a movie"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="bg-slate-900 w-full px-4 py-4 rounded-full text-slate-200 outline-none placeholder:text-slate-100"
      />

      <button
        type="submit"
        className="cursor-pointer absolute right-1.5 top-1/2 transform-[translate(0%,-50%)] bg-slate-600 text-slate-100 aspect-square h-[80%] rounded-full flex justify-center items-center"
      >
        <Search className="text-slate-100" />
      </button>
    </form>
  );
};

export default MoviesSearch;
