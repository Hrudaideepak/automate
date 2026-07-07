"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [script, setScript] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [result, setResult] = useState<any>(null);

  const handleScriptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setScript(text);
    setWordCount(text.trim().split(/\s+/).filter((w) => w.length > 0).length);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setResult(null);
    
    try {
      const apiUrl = `http://127.0.0.1:8000/api/generate-script`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "My Masterpiece", script_text: script }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        alert("Error: " + (data.detail || "Something went wrong"));
      } else {
        setResult(data.data);
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Failed to connect to the Python Backend. Make sure the FastAPI server is running on port 8000!");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F9FC] text-slate-800 selection:bg-blue-300/50 overflow-auto relative flex flex-col items-center p-4 md:p-10 font-sans">
      
      {/* Liquid Glass Background (Fluid, colorful, light gradients) */}
      <div className="fixed top-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-pink-300 to-rose-100 blur-[120px] rounded-full pointer-events-none mix-blend-multiply opacity-60 animate-pulse" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-br from-blue-300 to-teal-100 blur-[130px] rounded-full pointer-events-none mix-blend-multiply opacity-60" />
      <div className="fixed top-[30%] left-[40%] w-[400px] h-[400px] bg-gradient-to-b from-yellow-200 to-orange-100 blur-[100px] rounded-full pointer-events-none mix-blend-multiply opacity-50" />

      {/* Bento Grid Layout */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-6 mt-10"
      >
        
        {/* Box 1: Title & Info (Minimalism + Glassmorphism) */}
        <div className="col-span-1 md:col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-10 flex flex-col justify-center">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-none mb-6"
            >
              Cine<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Flow</span>
            </motion.h1>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              The light-speed studio. Autonomous agents direct, light, and render your script instantly.
            </p>
          </div>
        </div>

        {/* Box 2: The Script Input (Glassmorphism + Neomorphism vibes) */}
        <div className="col-span-1 md:col-span-12 lg:col-span-8 bg-white/40 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] p-8 relative flex flex-col min-h-[400px]">
          
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span>
              Director's Script
            </h3>
            <span className={`text-sm font-bold px-4 py-1.5 rounded-full shadow-inner ${wordCount > 2500 ? 'bg-red-100 text-red-600' : 'bg-slate-200/50 text-slate-500'}`}>
              {wordCount} / 2500
            </span>
          </div>
          
          <textarea
            value={script}
            onChange={handleScriptChange}
            placeholder="EXT. ANCIENT TEMPLE - DAY&#10;&#10;Golden sunlight hits the marble pillars. A warrior steps forward..."
            className="w-full flex-grow bg-white/30 backdrop-blur-sm border-2 border-transparent focus:border-white/80 rounded-2xl p-6 text-slate-700 placeholder-slate-400 outline-none resize-none font-medium text-lg transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)]"
          />
        </div>

        {/* Box 3: Generate Button (Claymorphism - tactile, 3D extruded feel) */}
        <div className="col-span-1 md:col-span-12 flex justify-end mb-10">
          <motion.button
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ y: 2, scale: 0.99, boxShadow: "inset 0px 4px 8px rgba(0,0,0,0.1), 0px 2px 4px rgba(0,0,0,0.05)" }}
            disabled={wordCount === 0 || wordCount > 2500 || isGenerating}
            onClick={handleGenerate}
            className={`
              relative px-12 py-5 rounded-[2rem] font-black tracking-wide text-xl transition-all duration-300
              shadow-[0px_10px_20px_rgba(59,130,246,0.3),_inset_0px_3px_0px_rgba(255,255,255,0.4),_inset_0px_-3px_0px_rgba(0,0,0,0.1)]
              ${wordCount > 2500 
                ? "bg-red-300 text-red-700 cursor-not-allowed shadow-[inset_0px_3px_0px_rgba(255,255,255,0.4),_inset_0px_-3px_0px_rgba(0,0,0,0.1)]" 
                : wordCount === 0 || isGenerating
                ? "bg-slate-300 text-slate-500 cursor-not-allowed shadow-[inset_0px_3px_0px_rgba(255,255,255,0.4),_inset_0px_-3px_0px_rgba(0,0,0,0.1)]"
                : "bg-gradient-to-b from-blue-400 to-blue-500 text-white"
              }
            `}
          >
            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.span key="generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3">
                  <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  RENDERING...
                </motion.span>
              ) : wordCount > 2500 ? (
                <motion.span key="error" className="flex items-center gap-2">LIMIT EXCEEDED</motion.span>
              ) : (
                <motion.span key="ready" className="flex items-center gap-2">
                  SHOOT SCENE 
                  <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      {/* Box 4: The Output (Shown only when result exists) */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
            className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20"
          >
            {/* Left: Movie Poster */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[2.5rem] p-6 flex flex-col items-center justify-center">
              <h3 className="text-xl font-bold text-slate-800 self-start mb-6 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-purple-500"></span>
                Official Poster
              </h3>
              <div className="w-full h-full min-h-[400px] bg-slate-200/50 rounded-[1.5rem] overflow-hidden relative shadow-inner">
                {result.movie_poster_url ? (
                  <img src={result.movie_poster_url} alt="Generated Movie Poster" className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-medium">No Poster Generated</div>
                )}
              </div>
            </div>

            {/* Right: AI Output Details */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)] rounded-[2.5rem] p-8 flex flex-col max-h-[600px] overflow-hidden">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2 shrink-0">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                Director's Notes
              </h3>
              <div className="overflow-y-auto pr-4 space-y-6 text-slate-700 custom-scrollbar">
                <div className="bg-white/60 p-6 rounded-2xl shadow-sm border border-white/50">
                  <h4 className="text-sm uppercase tracking-widest font-black text-slate-400 mb-2">Title</h4>
                  <p className="font-semibold text-lg">{result.title}</p>
                </div>
                
                <div className="bg-white/60 p-6 rounded-2xl shadow-sm border border-white/50">
                  <h4 className="text-sm uppercase tracking-widest font-black text-slate-400 mb-2">CrewAI Output</h4>
                  <pre className="whitespace-pre-wrap font-sans text-base leading-relaxed">
                    {result.crew_output}
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
