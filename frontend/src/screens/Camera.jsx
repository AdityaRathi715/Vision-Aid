import React, { useEffect, useState } from "react";
import { ArrowLeft, AlertTriangle, Volume2, Zap } from "lucide-react";
import { useTTS } from "../hooks/useSpeech";

const frames = [
    {
        caption: "Person detected ahead at 1.2 meters. Door 3.8 meters to your right.",
        danger: false,
        boxes: [
            { id: 1, type: "person", label: "Person", conf: 96, dist: 1.2, color: "#4FFFA0", x: 32, y: 28, w: 28, h: 52 },
            { id: 2, type: "door",   label: "Door",   conf: 88, dist: 3.8, color: "#0A84FF", x: 66, y: 22, w: 22, h: 60 },
            { id: 3, type: "object", label: "Bag",    conf: 74, dist: 2.1, color: "#FF9F0A", x: 10, y: 62, w: 18, h: 22 },
        ],
    },
    {
        caption: "Warning, obstacle very close. Please stop.",
        danger: true,
        boxes: [
            { id: 1, type: "person", label: "Cyclist", conf: 92, dist: 0.6, color: "#FF453A", x: 28, y: 18, w: 44, h: 68 },
            { id: 2, type: "object", label: "Curb",    conf: 81, dist: 0.4, color: "#FF9F0A", x: 8,  y: 72, w: 78, h: 12 },
        ],
    },
    {
        caption: "Open pathway. Safe to proceed.",
        danger: false,
        boxes: [
            { id: 1, type: "door", label: "Signpost", conf: 83, dist: 4.6, color: "#0A84FF", x: 46, y: 20, w: 10, h: 36 },
            { id: 2, type: "object", label: "Bench",   conf: 79, dist: 5.2, color: "#FF9F0A", x: 62, y: 56, w: 24, h: 18 },
        ],
    },
];

export const Camera = ({ onBack }) => {
    const [idx, setIdx] = useState(0);
    const [scanning, setScanning] = useState(true);
    const { speak } = useTTS();
    const current = frames[idx];

    useEffect(() => {
        const t = setInterval(() => setIdx((i) => (i + 1) % frames.length), 4600);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        if (scanning) speak(current.caption);
    }, [idx, scanning, current.caption, speak]);

    return (
        <div className="screen-enter flex-1 flex flex-col relative pb-24" data-testid="camera-screen">
            {/* Camera preview */}
            <div className="relative flex-1 m-3 mt-2 rounded-3xl overflow-hidden ring-1 ring-white/10">
                <img
                    src="https://images.unsplash.com/photo-1707872470559-3a3f4d50fae4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MTJ8MHwxfHNlYXJjaHwzfHx1cmJhbiUyMHN0cmVldCUyMHBlZGVzdHJpYW4lMjBwb3Z8ZW58MHx8fHwxNzc4MDEzOTM1fDA&ixlib=rb-4.1.0&q=85"
                    alt="Live camera feed showing urban street"
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

                {/* Top bar */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between z-20">
                    <button
                        onClick={onBack}
                        data-testid="camera-back-btn"
                        aria-label="Back"
                        className="glass-strong rounded-full w-10 h-10 flex items-center justify-center text-white tap-feedback"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <div className="glass-strong rounded-full px-3 py-1.5 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#FF453A] animate-pulse" />
                        <span className="text-[11px] font-mono uppercase tracking-widest text-white">LIVE · OBJECT DETECT</span>
                    </div>
                </div>

                {/* Scanning line */}
                {scanning && (
                    <div className="absolute inset-x-0 h-1/2 pointer-events-none overflow-hidden">
                        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#4FFFA0] to-transparent shadow-[0_0_24px_#4FFFA0] animate-scan" />
                    </div>
                )}

                {/* Bounding boxes */}
                {current.boxes.map((b) => (
                    <div
                        key={`${idx}-${b.id}`}
                        className="absolute bbox rounded-lg"
                        style={{
                            left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%`,
                            border: `2px solid ${b.color}`,
                            boxShadow: `inset 0 0 0 1px ${b.color}44, 0 0 18px ${b.color}55`,
                        }}
                    >
                        <div
                            className="absolute -top-6 left-0 px-2 py-0.5 rounded-md text-[10px] font-semibold font-mono tracking-wide"
                            style={{ background: b.color, color: "#0A0A0F" }}
                        >
                            {b.label} · {b.conf}%
                        </div>
                        <div className="absolute -bottom-5 right-0 text-[10px] font-mono text-white/90 bg-black/60 rounded px-1.5 py-0.5">
                            {b.dist}m
                        </div>
                    </div>
                ))}

                {/* Danger alert */}
                {current.danger && (
                    <div className="absolute top-14 inset-x-3 z-30 rounded-2xl bg-[#FF453A]/95 backdrop-blur px-4 py-3 flex items-center gap-3 animate-danger-pulse" data-testid="camera-danger-alert">
                        <AlertTriangle size={20} className="text-white" />
                        <div>
                            <p className="text-sm font-semibold text-white">Obstacle very close</p>
                            <p className="text-[11px] text-white/85">Please stop and listen</p>
                        </div>
                    </div>
                )}

                {/* Distance summary */}
                <div className="absolute bottom-28 inset-x-3 z-20 glass-strong rounded-2xl px-4 py-3">
                    <p className="text-[10px] uppercase tracking-widest text-white/50">Distances</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                        {current.boxes.map((b) => (
                            <div key={b.id} className="flex items-center gap-1.5 text-xs">
                                <span className="w-2 h-2 rounded-full" style={{ background: b.color }} />
                                <span className="text-white font-medium">{b.label}</span>
                                <span className="text-white/60 font-mono">{b.dist}m</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* TTS caption */}
            <div className="mx-3 mb-3 glass-strong rounded-2xl p-4" aria-live="polite" data-testid="camera-tts-bar">
                <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#4FFFA0]/15 flex items-center justify-center shrink-0">
                        <Volume2 size={16} className="text-[#4FFFA0]" />
                    </div>
                    <div className="flex-1">
                        <p className="text-[10px] uppercase tracking-widest text-white/40">Speaking</p>
                        <p className="text-sm text-white mt-0.5 leading-snug">
                            {current.caption}
                            <span className="tts-cursor text-[#4FFFA0]">|</span>
                        </p>
                    </div>
                    <button
                        onClick={() => setScanning((s) => !s)}
                        data-testid="camera-toggle-scan-btn"
                        aria-label={scanning ? "Pause" : "Resume"}
                        className={`w-9 h-9 rounded-full flex items-center justify-center tap-feedback ${scanning ? "bg-[#4FFFA0] text-[#0A0A0F]" : "bg-white/10 text-white"}`}
                    >
                        <Zap size={16} strokeWidth={2.4} />
                    </button>
                </div>
            </div>
        </div>
    );
};
