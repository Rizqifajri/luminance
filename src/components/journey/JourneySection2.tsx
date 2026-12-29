"use client";

import Image from "next/image";
import { blurDataURL } from "@/lib/imageLoader";

export const JourneySection2 = () => {
  return (
    <div className="min-w-screen h-screen flex items-center justify-center px-4 sm:px-6 md:px-12 lg:px-16 xl:px-24">
      <div className="max-w-7xl w-full">
        <div className="">
          <p className="text-lg sm:text-xl md:text-2xl text-gray-400 uppercase tracking-wider">
            Memorable Photoshoot Challenge
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold tracking-tight leading-tight">
            1st Photoshoot
          </h2>
        </div>

        {/* Large Image - No Rounded Corners */}
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-zinc-900">
          <Image
            src="/images/luma-fotoshoot.jpg"
            alt="First Photoshoot - Luminance Team"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1280px"
            className="object-cover"
            loading="lazy"
            placeholder="blur"
            blurDataURL={blurDataURL}
            quality={90}
          />
        </div>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mt-4">
          Our first professional photoshoot, capturing the essence of our team and vision.
        </p>
      </div>
    </div>
  );
};

