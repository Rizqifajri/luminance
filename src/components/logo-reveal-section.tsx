"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const LogoRevealSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = sectionRef.current;
    const logo = logoRef.current;

    if (!section || !logo) return;

    // Fade in animation
    gsap.fromTo(
      logo,
      {
        opacity: 0,
        scale: 0.8,
        y: 50,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top center",
          end: "center center",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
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
      className="relative min-h-screen w-full flex items-center justify-center bg-black px-4 sm:px-8 md:px-16 py-20"
    >
      <div
        ref={logoRef}
        className="relative w-full max-w-5xl mx-auto"
      >
        <Image
          src="/images/CIE2B3.png"
          alt="Cretivox Internship Experience II - Batch ▲"
          width={1920}
          height={400}
          className="w-full h-auto object-contain"
          priority
          quality={95}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1280px"
        />
      </div>
    </section>
  );
};

