import React, { useState } from "react";
import { ArrowLeft, CornerUpRight, RefreshCw, Clock, Route, Thermometer, Navigation as NavIcon } from "lucide-react";
import { useTTS } from "../hooks/useSpeech";

export const Navigation = ({ onBack }) => {
    const { speak } = useTTS();
    const direction = {
        primary: "Continue on MG Road",
        secondary: "Turn right in 180 m",
    };

    const [repeating, setRepeating] = useState(false);
    const repeat = () => {
        setRepeating(true);
        speak(`${direction.primary}. ${direction.secondary}`);
        setTimeout(() => setRepeating(false), 1400);
    };

    return (
        <div className="screen-enter flex-1 flex flex-col relative pb-24" data-testid="navigation-screen">
            {/* Map area */}
            <div className="relative flex-1 m-3 mt-2 rounded-3xl overflow-hidden ring-1 ring-white/10 bg-[#0A0A0F]">
                <img
                    src="https://images.unsplash.com/photo-1693763552188-4ac791a0dc63?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0JTIwbWFwJTIwdG9wJTIwdmlld3xlbnwwfHx8fDE3NzgwMTM5NDB8MA&ixlib=rb-4.1.0&q=85"
                    alt="Dark navigation map"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-grid-map bg-grid-map opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F]/40 via-transparent to-[#0A0A0F]" />

                {/* Top bar */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between z-20">
                    <button
                        onClick={onBack}
                        data-testid="nav-back-btn"
                        aria-label="Back"
                        className="glass-strong rounded-full w-10 h-10 flex items-center justify-center text-white tap-feedback"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <div className="glass-strong rounded-full px-3 py-1.5 flex items-center gap-2">
                        <NavIcon size={12} className="text-[#4FFFA0]" />
                        <span className="text-[11px] font-mono uppercase tracking-widest text-white">MG ROAD · WALKING</span>
                    </div>
                </div>

                {/* Abstract route SVG */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 600" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id="route" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#4FFFA0" stopOpacity="0.9"/>
                            <stop offset="100%" stopColor="#4FFFA0" stopOpacity="0.2"/>
                        </linearGradient>
                    </defs>
                    <path d="M 50 540 C 80 420, 180 420, 200 320 S 260 180, 340 60" stroke="url(#route)" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="12 8" />
                    <circle cx="50" cy="540" r="10" fill="#4FFFA0" />
                    <circle cx="340" cy="60" r="8" fill="white" />
                </svg>

                {/* User dot */}
                <div className="absolute left-[10%] bottom-[12%]">
                    <div className="relative w-5 h-5">
                        <div className="absolute inset-0 rounded-full bg-[#4FFFA0]/30 animate-pulse-ring" />
                        <div className="absolute inset-1 rounded-full bg-[#4FFFA0] ring-2 ring-[#0A0A0F]" />
                    </div>
                </div>

                {/* Direction card */}
                <div className="absolute top-16 inset-x-3 glass-strong rounded-2xl p-4 flex items-center gap-4 z-20" data-testid="nav-direction-card">
                    <div className="w-14 h-14 rounded-2xl bg-[#4FFFA0]/20 text-[#4FFFA0] flex items-center justify-center">
                        <CornerUpRight size={28} strokeWidth={2.2} />
                    </div>
                    <div className="flex-1">
                        <p className="font-display text-lg font-semibold text-white leading-tight">{direction.primary}</p>
                        <p className="text-xs text-white/60 mt-0.5">{direction.secondary}</p>
                    </div>
                    <div className="text-right">
                        <p className="font-display text-2xl font-bold text-[#4FFFA0]">180</p>
                        <p className="text-[10px] uppercase tracking-wider text-white/45">meters</p>
                    </div>
                </div>
            </div>

            {/* Info cards */}
            <div className="px-3 grid grid-cols-3 gap-2.5" data-testid="nav-info-cards">
                {[
                    { icon: Clock, label: "ETA", value: "8 min", sub: "arrive 09:42" },
                    { icon: Route, label: "Distance", value: "560 m", sub: "walking" },
                    { icon: Thermometer, label: "Temp", value: "27°", sub: "clear sky" },
                ].map(({ icon: Icon, label, value, sub }) => (
                    <div key={label} className="glass rounded-2xl p-3">
                        <div className="flex items-center gap-1.5 text-white/50">
                            <Icon size={12} />
                            <span className="text-[10px] uppercase tracking-wider">{label}</span>
                        </div>
                        <p className="font-display text-lg font-bold text-white mt-1 leading-none">{value}</p>
                        <p className="text-[10px] text-white/40 mt-1">{sub}</p>
                    </div>
                ))}
            </div>

            <div className="px-3 mt-3">
                <button
                    onClick={repeat}
                    data-testid="nav-repeat-btn"
                    aria-label="Repeat direction"
                    className={`w-full rounded-2xl py-4 font-display font-semibold text-base tap-feedback transition-all flex items-center justify-center gap-2 ${
                        repeating
                            ? "bg-[#4FFFA0] text-[#0A0A0F] animate-glow-pulse"
                            : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                    }`}
                >
                    <RefreshCw size={18} className={repeating ? "animate-spin" : ""} />
                    Repeat direction
                </button>
            </div>
        </div>
    );
};
