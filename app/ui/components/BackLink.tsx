"use client";

import Image from "next/image";
import backImg from "@/public/back.png";
import { useRouter } from "next/navigation";

const BackLink = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="absolute z-1 top-4 left-4 bg-emerald-900 p-2 rounded-full cursor-pointer"
    >
      <Image src={backImg} alt="Back" width={25} height={25} />
    </button>
  );
};

export default BackLink;
