"use client";

import React from "react";
import { Cpu } from "lucide-react";

export default function PageLoader() {
    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#000b02]">
            {/* Background Ambient Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-600/10 blur-[120px] rounded-full" />

            <div className="relative flex flex-col items-center">
                {/* Animated CPU Icon */}
                <div className="relative mb-8 group">
                    <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-2xl animate-pulse" />
                    <div className="relative w-20 h-20 bg-emerald-600/20 border border-emerald-500/30 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/20 overflow-hidden">
                        <Cpu className="text-emerald-400 h-10 w-10 animate-[pulse_2s_ease-in-out_infinite]" />

                        {/* Scanning Bar Animation */}
                        <div className="absolute inset-x-0 h-[2px] bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)] animate-[scan_2s_linear_infinite]" />
                    </div>
                </div>

                {/* Loading Text */}
                <div className="space-y-3 text-center">
                    <h2 className="text-white text-xl font-black tracking-widest italic flex items-center gap-3">
                        FIX<span className="text-emerald-500">LAB</span>
                        <span className="flex gap-1">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                        </span>
                    </h2>
                    <p className="text-emerald-500/60 font-bold uppercase tracking-[0.3em] text-[10px] animate-pulse">
                        Initializing Hardware Engine
                    </p>
                </div>

                {/* Technical Progress Bar */}
                <div className="mt-8 w-64 h-[4px] bg-emerald-950 rounded-full overflow-hidden border border-emerald-500/10">
                    <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)] animate-[loading_1.5s_ease-in-out_infinite]" />
                </div>
            </div>

            <style jsx global>{`
        @keyframes scan {
          0% { top: -10%; }
          100% { top: 110%; }
        }
        @keyframes loading {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
        </div>
    );
}
