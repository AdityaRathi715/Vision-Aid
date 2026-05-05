import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export const Splash = ({ onDone }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const start = Date.now();
        const dur = 2600;
        const tick = () => {
            const p = Math.min(1, (Date.now() - start) / dur);
            setProgress(p);
            if (p < 1) requestAnimationFrame(tick);
            else setTimeout(onDone, 220);
        };
        const id = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(id);
    }, [onDone]);

    return (
        <div
            className="screen-enter flex-1 flex flex-col items-center justify-center relative px-8"
            data-testid="splash-screen"
        >
            {/* Glowing ring */}
            <div className="relative w-44 h-44 mb-10 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-[#4FFFA0]/30 animate-pulse-ring" />
                <div className="absolute inset-2 rounded-full border border-[#4FFFA0]/20 animate-pulse-ring" style={{ animationDelay: "0.6s" }} />
                <div className="absolute inset-6 rounded-full bg-gradient-to-br from-[#4FFFA0]/20 to-transparent blur-2xl" />
                <div className="relative w-28 h-28 rounded-full bg-[#0A0A0F] ring-1 ring-[#4FFFA0]/40 neon-ring flex items-center justify-center">
                    <Eye size={40} className="text-[#4FFFA0]" strokeWidth={1.6} />
                </div>
            </div>

            <h1 className="font-display text-5xl tracking-tight font-bold" data-testid="splash-title">
                <span className="text-white">Vision</span>
                <span className="neon-text">Aid</span>
            </h1>
            <p className="mt-3 text-sm text-white/55 font-medium tracking-wide text-center max-w-[260px]">
                AI navigation for independent living
            </p>

            {/* Progress */}
            <div className="absolute bottom-16 inset-x-10">
                <div className="h-[3px] rounded-full bg-white/10 overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-[#4FFFA0] via-[#4FFFA0] to-white rounded-full transition-[width] duration-150"
                        style={{ width: `${progress * 100}%` }}
                    />
                </div>
                <div className="flex items-center justify-between mt-3 text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                    <span>initializing · vision core</span>
                    <span>{Math.round(progress * 100)}%</span>
                </div>
            </div>
        </div>
    );
};
