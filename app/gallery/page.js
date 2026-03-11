"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ShoppingBag, Heart } from "lucide-react";

const photos = [
  { id: 1, title: "Misty Peaks", price: 45, img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Deep Ocean", price: 60, img: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Forest Path", price: 35, img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Golden Hour", price: 50, img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80" },
];

export default function Gallery() {
  const container = useRef(null);

  useGSAP(() => {
    // Reveal animation on load
    gsap.from(".photo-card", {
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    });
  }, { scope: container });

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8" ref={container}>
      <h2 className="text-4xl font-serif mb-12 text-center">Curated Collection</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {photos.map((photo) => (
          <div key={photo.id} className="photo-card group relative overflow-hidden rounded-lg cursor-pointer">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={photo.img}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-serif mb-2">{photo.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-300">${photo.price}</span>
                  <div className="flex gap-4">
                    <button className="hover:text-red-500 transition-colors"><Heart size={20} /></button>
                    <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-zinc-200 transition-colors">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}