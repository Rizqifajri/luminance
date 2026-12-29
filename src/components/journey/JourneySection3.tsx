"use client";

import Image from "next/image";

export const JourneySection3 = () => {
  return (
    <div
      className="min-w-screen h-screen flex items-center justify-start  bg-yellow-500"
    >
      <div className="max-w-[1800px] w-full h-full py-10 px-5 relative">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 h-full">
          {/* Left Column - LUMINANCE Title + Image */}
          <div className="flex flex-col justify-between">
            <div className="mb-6">
              <h2
                className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-tight text-black overflow-hidden"
              >
                LUMINANCE
              </h2>
              <p
                className="text-sm md:text-base lg:text-lg text-gray-800 mt-4 max-w-sm"
              >
                lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet
              </p>
            </div>

            {/* Left Image Box */}
            <div
              className="w-full aspect-[3/2] overflow-hidden relative"
            >
              <Image
                src="/journey-assets/camping2.jpg"
                alt="Camping 2"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Center Column - Image Top + Text Bottom */}
          <div className="flex flex-col justify-between">
            {/* Top Center Image Box */}
            <div
              className="w-full aspect-[3/2] overflow-hidden mb-6 relative"
            >
              <Image
                src="/journey-assets/camping3.jpg"
                alt="Camping 3"
                fill
                className="object-cover"
              />
            </div>

            {/* Center Text */}
            <div className="space-y-3">
              <h3
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-black overflow-hidden"
              >
                CAMPING CIE2B3
              </h3>
              <p
                className="text-sm md:text-base lg:text-lg text-gray-800"
              >
                Camping yang seru dan challenging buat Luminance. disini kita bisa berbagi cerita dan membuat kenangan yang akan selalu diingat.
              </p>
            </div>
          </div>

          {/* Right Column - Text Top + Large Image Bottom */}
          <div className="flex flex-col justify-between">
            {/* Top Right Text */}
            <div className="mb-6">
              <p
                className="text-sm md:text-base lg:text-lg text-gray-800 text-right"
              >
                and Finnally, kita dapetin Offical Lanyard kita dari Cretivox! we are proud of it!
              </p>
            </div>

            {/* Right Image Box - Larger/Taller */}
            <div
              className="w-full aspect-[4/5] overflow-hidden relative"
            >
              <Image
                src="/journey-assets/camping1.jpg"
                alt="Camping 1"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
