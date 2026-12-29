"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JourneySection1 } from "./journey/JourneySection1";
import { JourneySection2 } from "./journey/JourneySection2";
import { JourneySection3 } from "./journey/JourneySection3";
import { JourneySection4 } from "./journey/JourneySection4";
import { JourneySection5 } from "./journey/JourneySection5";

gsap.registerPlugin(ScrollTrigger);

export const JourneySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;

    if (!section || !scrollContainer) return;

    // Calculate the scroll amount
    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    const horizontalScroll = gsap.to(scrollContainer, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      horizontalScroll.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === section) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black text-white overflow-hidden"
    >
      <div className="h-screen flex items-center">
        <div
          ref={scrollContainerRef}
          className="flex"
        >
          {/* Intro Slide */}
          <div className="min-w-screen h-screen flex items-center justify-center px-8 md:px-16 lg:px-24">
            <div className="text-center space-y-8 max-w-4xl">
              <p className="text-2xl md:text-3xl lg:text-4xl tracking-wide text-yellow-500 uppercase">
                Luminance Journey
              </p>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
                Our Story
              </h1>
              <p className="text-xl md:text-2xl text-gray-400">
                A timeline of growth, innovation, and memorable moments
              </p>
            </div>
          </div>

          {/* Section 1: On Bonding */}
          <JourneySection1 />

          {/* Section 2: First Photoshoot */}
          <JourneySection2 />

          {/* Section 3: Campaign */}
          <JourneySection3 />

          {/* Section 4: Campus Activities */}
          <JourneySection4 />

          {/* Section 5: Memorable Moments */}
          <JourneySection5 />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-8 flex items-center gap-3 text-gray-400 text-sm">
        <span>Scroll horizontally to explore</span>
        <svg
          className="w-5 h-5 animate-bounce-horizontal"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </div>
    </section>
  );
};

