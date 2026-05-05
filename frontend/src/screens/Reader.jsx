import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play, Pause, RotateCcw, ScanText } from "lucide-react";
import { useTTS } from "../hooks/useSpeech";

const words = (
    "Platform 3. Train to Mumbai Central departs at 10:45. " +
    "Please mind the gap between the train and the platform. " +
    "Accessible coach is located at the front of the train."
).split(" ");

export const Reader = ({ onBack }) => {
    const { speak, stop } = useTTS();
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (!playing) { clearInterval(timerRef.current); return; }
        timerRef.current = setInterval(() => {
            setActive((i) => {
                if (i >= words.length - 1) { setPlaying(false); return i; }
                return i + 1;
            });
        }, 380);
        return () => clearInterval(timerRef.current);
    }, [playing]);

    const toggle = () => {
        if (playing) { stop(); setPlaying(false); return; }
        speak(words.join(" "));
        setPlaying(true);
    };

    const restart = () => {
        stop();
        setActive(0);
        setPlaying(false);
    };

    const progress = (active / (words.length - 1)) * 100;

    return (
        <div className="screen-enter flex-1 flex flex-col pb-24" data-testid="reader-screen">
            <div className="flex items-center gap-3 px-5 pt-4">
                <button
                    onClick={onBack}
                    data-testid="reader-back-btn"
                    aria-label="Back"
                    className="glass rounded-full w-10 h-10 flex items-center justify-center text-white tap-feedback"
                >
                    <ArrowLeft size={18} />
                </button>
                <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Text Reader</p>
                    <h3 className="font-display text-xl font-bold text-white leading-tight">Station Sign · OCR</h3>
                </div>
            </div>

            {/* OCR preview strip */}
            <div className="mx-5 mt-4 rounded-2xl overflow-hidden ring-1 ring-white/10 relative">
                <div className="h-28 bg-gradient-to-br from-neutral-800 to-neutral-900 flex items-center justify-center relative">
                    <div className="absolute inset-0 dot-grid opacity-40" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <ScanText size={42} className="text-white/20" />
                    </div>
                    <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4FFFA0] to-transparent shadow-[0_0_14px_#4FFFA0] animate-scan" />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#4FFFA0]/90 text-[#0A0A0F] text-[10px] font-mono font-semibold">
                        OCR · 98% confidence
                    </div>
                </div>
            </div>

            {/* Highlighted text */}
            <div className="mx-5 mt-4 glass-strong rounded-3xl p-5 flex-1 overflow-y-auto no-scrollbar" data-testid="reader-text-block">
                <p className="font-display text-[17px] leading-[1.7] text-white/90">
                    {words.map((w, i) => (
                        <span
                            key={i}
                            className={`transition-all duration-200 ${
                                i === active
                                    ? "bg-[#4FFFA0] text-[#0A0A0F] rounded px-1 py-0.5 mx-0.5 shadow-[0_0_20px_rgba(79,255,160,0.5)]"
                                    : i < active
                                    ? "text-white"
                                    : "text-white/40"
                            }`}
                        >
                            {w}{" "}
                        </span>
                    ))}
                </p>
            </div>

            {/* Controls */}
            <div className="mx-5 mt-4 glass rounded-3xl p-4" data-testid="reader-controls">
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#4FFFA0] to-white transition-[width] duration-200" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-white/40">
                    <span>{String(Math.floor(active * 0.38)).padStart(2, "0")}:{String(Math.floor((active * 0.38) % 60)).padStart(2, "0")}</span>
                    <span>{Math.round(progress)}%</span>
                </div>

                <div className="flex items-center justify-center gap-5 mt-4">
                    <button
                        onClick={restart}
                        data-testid="reader-restart-btn"
                        aria-label="Restart"
                        className="w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center tap-feedback hover:bg-white/10"
                    >
                        <RotateCcw size={18} />
                    </button>
                    <button
                        onClick={toggle}
                        data-testid="reader-play-btn"
                        aria-label={playing ? "Pause" : "Play"}
                        className="w-16 h-16 rounded-full bg-[#4FFFA0] text-[#0A0A0F] flex items-center justify-center tap-feedback animate-glow-pulse"
                    >
                        {playing ? <Pause size={26} strokeWidth={2.4} /> : <Play size={26} strokeWidth={2.4} className="ml-1"/>}
                    </button>
                    <button
                        onClick={() => { setActive((i) => Math.max(0, i - 3)); }}
                        data-testid="reader-repeat-btn"
                        aria-label="Repeat phrase"
                        className="w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center tap-feedback hover:bg-white/10"
                    >
                        <Play size={18} className="ml-0.5 rotate-180" />
                    </button>
                </div>
            </div>
        </div>
    );
};
