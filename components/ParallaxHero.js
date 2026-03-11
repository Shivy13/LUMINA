"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { Button } from "./components/ui/Button"; // Assume a simple Tailwind button
import { Button } from "@material-tailwind/react";

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxHero({ image, title, subtitle, category }) {
  const container = useRef(null);
  const imageRef = useRef(null);

  useGSAP(
    () => {
      // Parallax Effect: Move image slower than scroll
      gsap.to(imageRef.current, {
        yPercent: 30, // Move down 30%
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom", // Start when top of section hits bottom of viewport
          end: "bottom top",   // End when bottom of section hits top of viewport
          scrub: true,         // Link animation to scrollbar
        },
      });
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src={image}
          alt={title}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4">
        <span className="uppercase tracking-[0.3em] text-sm font-light mb-4 block animate-fade-in-up">
          {category}
        </span>
        <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
          {title}
        </h1>
        <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <Button variant="outline">Explore Gallery</Button>
      </div>
    </section>
  );
}