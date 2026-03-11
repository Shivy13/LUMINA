import ParallaxHero from "@/components/ParallaxHero";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-zinc-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center p-6 mix-blend-difference text-white">
        <h1 className="text-2xl font-serif tracking-widest">LUMINA</h1>
        <div className="space-x-8 text-sm uppercase tracking-widest">
          <Link href="/gallery" className="hover:text-zinc-400">Gallery</Link>
          <Link href="/upload" className="hover:text-zinc-400">Upload</Link>
        </div>
      </nav>

      {/* Parallax Sections */}
      <ParallaxHero 
        category="The Wild"
        title="Mountain Majesty"
        subtitle="Conquering the peaks of the unknown."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"
      />
      
      <ParallaxHero 
        category="The Deep"
        title="Ocean Depths"
        subtitle="Where the water meets the sky."
        image="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1920&q=80"
      />

      <ParallaxHero 
        category="The Green"
        title="Ancient Forests"
        subtitle="Whispers of the old world."
        image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Call to Action */}
      <section className="h-screen flex items-center justify-center bg-zinc-900 text-center px-4">
        <div>
          <h2 className="text-4xl md:text-6xl font-serif mb-6">Start Your Journey</h2>
          <p className="text-zinc-400 mb-8 max-w-md mx-auto">
            Join our community of photographers and collectors.
          </p>
          <Link href="/gallery">
            <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
              View Collection
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}