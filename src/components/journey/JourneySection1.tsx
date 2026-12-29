"use client";

import Image from "next/image";

export const JourneySection1 = () => {
  return (
    <div className="min-w-screen h-screen flex items-center justify-center px-8 md:px-16 lg:px-24">
      <div className="max-w-4xl space-y-8">
        <p className="text-xl md:text-2xl text-gray-400 uppercase tracking-wider">
          First Day Luminance at Cretivox
        </p>
        <h2 className="text-yellow-500 text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-tight">
          First meet
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl">
          Building strong foundations through team activities and shared experiences. Creating connections that last a lifetime.
        </p>
      </div>
      <div>
        <Image src="/images/luma-first-photo.jpg" alt="Journey Section 1" width={1000} height={1000} />
      </div>
    </div>
  );
};

