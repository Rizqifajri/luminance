"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import ScrollExplore from "./scroll-explore";
import LightRays from "./LightRays";
import { ResponsiveVideo } from "./responsive-video";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const lightRaysRef = useRef<HTMLDivElement>(null);
  const scrollExploreRef = useRef<HTMLDivElement>(null);
  const revealContentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const triangleMaskRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const hero = heroRef.current;
    const logo = logoRef.current;
    const lightRays = lightRaysRef.current;
    const scrollExplore = scrollExploreRef.current;
    const revealContent = revealContentRef.current;
    const overlay = overlayRef.current;
    const triangleMask = triangleMaskRef.current;

    if (!hero || !logo) return;

    // Create main timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Logo zoom animation - focus on triangle area (right side)
    tl.to(logo, {
      scale: 30,
      x: -800, // Negative value moves logo left, showing the right side (triangle)
      y: 200, // Adjust to focus on triangle
      duration: 1,
      ease: "power2.inOut",
    });

    // Fade out light rays as we zoom (keep them visible longer)
    if (lightRays) {
      tl.to(
        lightRays,
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        },
        0.6,
      );
    }

    // Fade out scroll explore text
    if (scrollExplore) {
      tl.to(
        scrollExplore,
        {
          opacity: 0,
          y: 20,
          duration: 0.3,
          ease: "power2.out",
        },
        0,
      );
    }

    // Add dark overlay during zoom
    if (overlay) {
      tl.to(
        overlay,
        {
          opacity: 1,
          duration: 0.8,
          ease: "power2.inOut",
        },
        0.3,
      );
    }

    // Fade out logo completely
    tl.to(
      logo,
      {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
      },
      0.7,
    );

    // Show video behind mask
    if (revealContent) {
      tl.to(
        revealContent,
        {
          opacity: 1,
          duration: 0.3,
        },
        0.5,
      );
    }

    // Triangle mask animation - expanding hole dengan smooth transition
    if (triangleMask) {
      // Start - triangle hole muncul smooth dari kecil (delayed)
      tl.fromTo(
        triangleMask,
        {
          opacity: 0,
          scale: 0.1,
        },
        {
          opacity: 0.95,
          scale: 0.5,
          duration: 0.4,
          ease: "power1.inOut",
        },
        0.55, // Diperlambat dari 0.4 ke 0.55
      );

      // Medium - smooth transition
      tl.to(
        triangleMask,
        {
          opacity: 1,
          scale: 1.2,
          duration: 0.35,
          ease: "power1.inOut",
        },
        0.85, // Disesuaikan
      );

      // Large
      tl.to(
        triangleMask,
        {
          scale: 2.5,
          duration: 0.35,
          ease: "power1.inOut",
        },
        1.1, // Disesuaikan
      );

      // Expand beyond screen dengan smooth ease
      tl.to(
        triangleMask,
        {
          scale: 5,
          duration: 0.4,
          ease: "power1.out",
        },
        1.35, // Disesuaikan
      );

      // Fade out smooth
      tl.to(
        triangleMask,
        {
          opacity: 0,
          duration: 0.3,
          ease: "power1.in",
        },
        1.6, // Disesuaikan
      );
    }

    // Fade out video at the end
    if (revealContent) {
      tl.to(
        revealContent,
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
        },
        1.8,
      );
    }

    return () => {
      if (typeof window !== "undefined") {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }
    };
  }, []);

  return (
    <div ref={heroRef} className="h-[200vh] relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        {/* Light Rays Background */}
        <div ref={lightRaysRef} className="absolute inset-0 z-0">
          <LightRays
            raysOrigin="top-center"
            raysColor="#FFF100"
            raysSpeed={1.5}
            lightSpread={1.2}
            rayLength={2.5}
            pulsating={true}
            fadeDistance={1.0}
            saturation={1.1}
            followMouse={true}
            mouseInfluence={0.15}
            noiseAmount={0.05}
            distortion={0.05}
            className="w-full h-full"
          />
        </div>

        {/* Dark Overlay */}
        <div
          ref={overlayRef}
          className="absolute inset-0 bg-black z-5 opacity-0"
        />

        {/* Logo */}
        <Image
          ref={logoRef}
          className="w-16 sm:w-20 md:w-16 lg:w-20 xl:w-24 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 will-change-transform"
          src="/logo/LOGO-LUMINANCE-03.png"
          alt="Luminance Logo"
          width={200}
          height={200}
          sizes="(max-width: 640px) 64px, (max-width: 768px) 80px, (max-width: 1024px) 64px, (max-width: 1280px) 80px, 96px"
          priority
          quality={90}
        />

        {/* Scroll Explore */}
        <div
          ref={scrollExploreRef}
          className="absolute bottom-2 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-10"
        >
          <ScrollExplore />
        </div>

        {/* Video Layer (behind mask) */}
        <div
          ref={revealContentRef}
          className="absolute inset-0 z-15 opacity-0 will-change-transform flex items-center justify-center bg-black"
        >
          <ResponsiveVideo
            src="/videos/luminance-reveal.mp4"
            autoPlay
            muted
            controls
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-contain max-w-full max-h-full"
          />
        </div>

        {/* Triangle Hole Mask - Full Screen dengan heavy blur untuk seamless edges */}
        <svg
          ref={triangleMaskRef}
          className="absolute z-20 opacity-0 will-change-transform pointer-events-none"
          style={{
            left: "-200vw",
            top: "-200vh",
            width: "500vw",
            height: "500vh",
            transformOrigin: "50% 50%",
            filter: "blur(10px)",
          }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Black overlay dengan narrow triangle hole - no visible edges */}
          <path
            d="M 0,0 L 100,0 L 100,100 L 0,100 L 0,0 Z M 50,0 L 40,100 L 60,100 Z"
            fill="black"
            fillRule="evenodd"
          />
        </svg>
      </div>
    </div>
  );
};
