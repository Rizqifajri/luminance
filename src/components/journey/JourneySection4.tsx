"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";

// Journey 4 images array
const journeyImages = [
  "/journey-4/luma-absen1.jpg",
  "/journey-4/luma-absen2.jpg",
  "/journey-4/luma-absen3.jpg",
  "/journey-4/luma-absen4.jpg",
  "/journey-4/luma-absen5.jpg",
  "/journey-4/luma-absen-6.jpg",
  "/journey-4/luma-absen7.jpg",
  "/journey-4/luma-absen8.jpg",
  "/journey-4/luma-absen9.jpg",
  "/journey-4/luma-absen10.jpg",
  "/journey-4/luma-absen11.jpg",
  "/journey-4/luma-absen12.jpg",
  "/journey-4/luma-absen13.jpg",
  "/journey-4/luma-absen14.jpg",
];

// Column component with bento box layout
const BentoColumn = ({
  images,
  baseSpeed,
  layout,
  scrollVelocity
}: {
  images: string[];
  baseSpeed: number;
  layout: ('tall' | 'square' | 'wide')[];
  scrollVelocity: number;
}) => {
  const columnRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  const getBoxClasses = (type: 'tall' | 'square' | 'wide') => {
    switch (type) {
      case 'tall':
        return 'aspect-[3/4]';
      case 'square':
        return 'aspect-square';
      case 'wide':
        return 'aspect-[4/3]';
    }
  };

  useEffect(() => {
    if (!columnRef.current) return;

    // Create infinite loop animation
    animationRef.current = gsap.to(columnRef.current, {
      y: "-50%",
      duration: baseSpeed,
      ease: "none",
      repeat: -1,
    });

    return () => {
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [baseSpeed]);

  // Adjust speed based on scroll velocity
  useEffect(() => {
    if (animationRef.current) {
      const speedMultiplier = 1 + Math.abs(scrollVelocity) * 3;
      animationRef.current.timeScale(speedMultiplier);
    }
  }, [scrollVelocity]);

  return (
    <div className="flex-shrink-0 w-full overflow-hidden relative">
      <div
        ref={columnRef}
        className="flex flex-col gap-5"
      >
        {/* Original content */}
        {layout.map((type, index) => (
          <div
            key={index}
            className={`${getBoxClasses(type)} w-full bg-black  overflow-hidden transition-transform duration-300 hover:scale-[1.02]`}
          >
            <div className="relative w-full h-full bg-zinc-800">
              <Image
                src={images[index % images.length]}
                alt={`Luminance moment ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                priority={index < 3}
              />
            </div>
          </div>
        ))}
        {/* Duplicate for seamless loop */}
        {layout.map((type, index) => (
          <div
            key={`dup-${index}`}
            className={`${getBoxClasses(type)} w-full  overflow-hidden transition-transform duration-300 hover:scale-[1.02]`}
          >
            <div className="relative w-full h-full bg-zinc-800">
              <Image
                src={images[index % images.length]}
                alt={`Luminance moment ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                priority={index < 3}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const JourneySection4 = () => {
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const lastScrollY = useRef(0);
  const velocityRef = useRef(0);

  // Layout patterns for each column (expanded to show more photos)
  const column1Layout: ('tall' | 'square' | 'wide')[] = ['tall', 'square', 'wide', 'tall'];
  const column2Layout: ('tall' | 'square' | 'wide')[] = ['wide', 'tall', 'square', 'wide', 'tall'];
  const column3Layout: ('tall' | 'square' | 'wide')[] = ['tall', 'square', 'wide', 'tall', 'square'];

  useEffect(() => {
    let rafId: number;

    const updateVelocity = () => {
      const currentScroll = window.scrollY;
      const delta = Math.abs(currentScroll - lastScrollY.current);

      // Calculate velocity (normalized between 0-1)
      const newVelocity = Math.min(delta / 100, 1);

      // Smooth interpolation
      velocityRef.current = velocityRef.current * 0.8 + newVelocity * 0.2;
      setScrollVelocity(velocityRef.current);

      lastScrollY.current = currentScroll;
      rafId = requestAnimationFrame(updateVelocity);
    };

    rafId = requestAnimationFrame(updateVelocity);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="min-w-screen h-screen flex items-center justify-center bg-black relative overflow-hidden">
      {/* Text Overlays */}
      <div className="absolute bottom-10 left-10 z-30 pointer-events-none">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-2xl">
          a Lot of Memorable Moments
        </h2>
      </div>

      <div className="absolute top-10 right-10 z-30 pointer-events-none">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white drop-shadow-2xl">
          Unforgatable Moments
        </h2>
      </div>

      {/* Bento Grid Container */}
      <div className="absolute inset-0 flex items-center justify-center p-10">
        <div className="grid grid-cols-3 gap-5 w-full max-w-[1400px] h-full overflow-hidden">
          {/* Column 1 - Left */}
          <BentoColumn
            images={[
              journeyImages[0],
              journeyImages[1],
              journeyImages[2],
              journeyImages[3],
            ]}
            baseSpeed={30}
            layout={column1Layout}
            scrollVelocity={scrollVelocity}
          />

          {/* Column 2 - Center */}
          <BentoColumn
            images={[
              journeyImages[4],
              journeyImages[5],
              journeyImages[6],
              journeyImages[7],
              journeyImages[8],
            ]}
            baseSpeed={35}
            layout={column2Layout}
            scrollVelocity={scrollVelocity}
          />

          {/* Column 3 - Right */}
          <BentoColumn
            images={[
              journeyImages[9],
              journeyImages[10],
              journeyImages[11],
              journeyImages[12],
              journeyImages[13],
              journeyImages[14],
            ]}
            baseSpeed={32}
            layout={column3Layout}
            scrollVelocity={scrollVelocity}
          />
        </div>
      </div>

      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black to-transparent pointer-events-none z-20"></div>
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none z-20"></div>
    </div>
  );
};
