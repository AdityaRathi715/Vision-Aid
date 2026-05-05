import React, { useEffect, useState } from "react";
import { Mic, ScanEye, Compass, BookOpen, AlertTriangle, ChevronRight, MicOff } from "lucide-react";
import { useSpeechRecognition, useTTS } from "../hooks/useSpeech";

const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
};

const tiles = [
    { id: "camera",     label: "Object Detection", hint: "Detect people & obstacles", icon: ScanEye, tone: "neon" },
    { id: "navigation", label: "Navigation",       hint: "Turn-by-turn guidance",     icon: Compass,  tone: "neon" },
    { id: "reader",     label: "Text Reader",      hint: "Read text aloud (OCR)",     icon: BookOpen, tone: "neon" },
    { id: "sos",        label: "Emergency SOS",    hint: "Hold to alert contacts",    icon: AlertTriangle, tone: "danger" },
];

export const Home = ({ userName, onNavigate }) => {
    const { start, stop, listening, transcript } = useSpeechRecognition();
    const { speak } = useTTS();
    const [pulse, setPulse] = useState(false);

    useEffect(() => {
        if (!transcript) return;
        const t = transcript.toLowerCase();
        const target =
            /obje|camera|detect/.test(t) ? "camera" :
            /navig|direct|map/.test(t)    ? "navigation" :
            /read|text|ocr/.test(t)        ? "reader" :
            /sos|emerg|help/.test(t)       ? "sos" :
            /sett/.test(t)                  ? "settings" : null;
        if (target) {
            setTimeout(() => {
                speak(`Opening ${target}`);
                onNavigate(target);
            }, 400);
        }
    }, [transcript, onNavigate, speak]);

    const toggleMic = () => {
        if (listening) { stop(); return; }
        setPulse(true); setTimeout(() => setPulse(false), 600);
        start();
        speak("I'm listening");
    };

    return (
        <div className="screen-enter flex-1 flex flex-col px-6 pt-2 pb-28 overflow-y-auto no-scrollbar" data-testid="home-screen">
            <div className="flex items-center justify-between pt-3">
                <div>
                    <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/40">{greeting()},</p>
                    <h2 className="font-display text-3xl font-bold text-white leading-tight" data-testid="home-greeting">
                        {userName} <span className="text-[#4FFFA0]">·</span>
                    </h2>
                </div>
                <div className="glass rounded-2xl px-3 py-2 text-right">
                    <p className="text-[10px] uppercase tracking-wider text-white/40">Assist</p>
                    <p className="text-sm font-semibold text-[#4FFFA0]">Ready</p>
                </div>
            </div>

            {/* Mic hero */}
            <div className="mt-8 flex flex-col items-center">
                <button
                    onClick={toggleMic}
                    aria-label={listening ? "Stop listening" : "Start voice command"}
                    data-testid="home-mic-btn"
                    className="relative w-36 h-36 rounded-full flex items-center justify-center tap-feedback focus-visible:ring-4 focus-visible:ring-[#4FFFA0]/40 outline-none"
                >
                    <span className="absolute inset-0 rounded-full bg-[#4FFFA0]/20 blur-2xl" />
                    {listening && <span className="absolute inset-0 rounded-full border-2 border-[#4FFFA0]/50 animate-pulse-ring" />}
                    {listening && <span className="absolute inset-0 rounded-full border border-[#4FFFA0]/30 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />}
                    {pulse && <span className="absolute inset-0 rounded-full border-2 border-white/40 animate-pulse-ring" />}
                    <span className="absolute inset-4 rounded-full bg-gradient-to-br from-[#4FFFA0] to-[#3AD686] shadow-[0_0_60px_rgba(79,255,160,0.55)]" />
                    <span className="relative z-10 w-20 h-20 rounded-full bg-[#4FFFA0] flex items-center justify-center text-[#0A0A0F]">
                        {listening ? <MicOff size={34} strokeWidth={2.4} /> : <Mic size={34} strokeWidth={2.4} />}
                    </span>
                </button>
                <p className="mt-5 text-sm text-white/70 font-medium" data-testid="home-mic-hint">
                    {listening ? "Listening…" : "Tap or say a command"}
                </p>
                {transcript && (
                    <p className="mt-1 text-xs text-[#4FFFA0]/80 font-mono max-w-[220px] text-center truncate">
                        &quot;{transcript}&quot;
                    </p>
                )}
                {!listening && !transcript && (
                    <div className="mt-3 flex flex-wrap gap-2 justify-center">
                        {['"Open camera"', '"Navigate home"', '"Read this"'].map((s) => (
                            <span key={s} className="text-[10px] px-2 py-1 rounded-full glass text-white/55 font-mono">{s}</span>
                        ))}
                    </div>
                )}
            </div>

            {/* Feature tiles */}
            <div className="mt-8 grid grid-cols-2 gap-3" data-testid="home-features-grid">
                {tiles.map((t, i) => {
                    const Icon = t.icon;
                    const danger = t.tone === "danger";
                    return (
                        <button
                            key={t.id}
                            onClick={() => onNavigate(t.id)}
                            data-testid={`home-tile-${t.id}`}
                            aria-label={t.label}
                            style={{ animationDelay: `${i * 70}ms` }}
                            className={`group tap-feedback text-left rounded-3xl p-4 relative overflow-hidden animate-float-up border transition-all duration-300 hover:-translate-y-1 ${
                                danger
                                    ? "bg-gradient-to-br from-[#FF453A]/18 to-[#0A0A0F] border-[#FF453A]/40 hover:border-[#FF453A]/70"
                                    : "bg-white/[0.04] border-white/10 hover:border-[#4FFFA0]/40 hover:bg-white/[0.07]"
                            }`}
                        >
                            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-10 ${
                                danger ? "bg-[#FF453A]/20 text-[#FF453A]" : "bg-[#4FFFA0]/15 text-[#4FFFA0]"
                            }`}>
                                <Icon size={22} strokeWidth={2} />
                            </div>
                            <p className="font-display text-base font-semibold text-white">{t.label}</p>
                            <p className="text-[11px] text-white/50 mt-0.5 leading-snug">{t.hint}</p>
                            <ChevronRight size={16} className="absolute top-4 right-4 text-white/30 group-hover:text-white group-hover:translate-x-0.5 transition" />
                            {!danger && (
                                <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-[#4FFFA0]/10 blur-2xl group-hover:bg-[#4FFFA0]/20 transition" />
                            )}
                        </button>
                    );
                })}
            </div>

            <div className="mt-5 glass rounded-2xl p-4 flex items-center justify-between">
                <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/40">Today</p>
                    <p className="font-display text-lg font-semibold text-white">3 safe walks · 1.8 km</p>
                </div>
                <div className="flex items-end gap-1 h-10">
                    {[40, 72, 55, 90, 30, 60, 80].map((h, i) => (
                        <div key={i} className="w-1.5 rounded-full bg-[#4FFFA0]/70" style={{ height: `${h}%` }} />
                    ))}
                </div>
            </div>
        </div>
    );
};
