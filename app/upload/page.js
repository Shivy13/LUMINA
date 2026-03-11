"use client";
import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function UploadPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Logic to upload to Cloudinary would go here
    // Then call API route to save metadata to DB
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-lg bg-zinc-900 p-8 rounded-xl border border-zinc-800">
        <h2 className="text-3xl font-serif mb-6">Upload Masterpiece</h2>
        
        <div className="space-y-4">
          <div className="border-2 border-dashed border-zinc-700 rounded-lg p-10 text-center hover:border-zinc-500 transition-colors cursor-pointer">
            <UploadCloud className="mx-auto mb-2 text-zinc-500" size={40} />
            <p className="text-sm text-zinc-400">Drag & drop or click to upload</p>
          </div>

          <input type="text" placeholder="Title" className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white focus:outline-none focus:border-zinc-500" />
          <input type="number" placeholder="Price ($)" className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white focus:outline-none focus:border-zinc-500" />
          <select className="w-full bg-zinc-950 border border-zinc-800 p-3 rounded text-white focus:outline-none focus:border-zinc-500">
            <option>Mountains</option>
            <option>Ocean</option>
            <option>Forest</option>
          </select>
          
          <button 
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded hover:bg-zinc-200 transition-colors"
          >
            {loading ? "Uploading..." : "Publish Photo"}
          </button>
        </div>
      </form>
    </div>
  );
}