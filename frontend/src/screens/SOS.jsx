import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, MapPin, Users, Wifi, Phone, ShieldAlert } from "lucide-react";
import { useTTS } from "../hooks/useSpeech";

const contacts = [
    { id: "mother", name: "Mother", rel: "Primary contact", phone: "+91 · ends 4892", img: "https://images.unsplash.com/photo-1629540266304-fff9c67b7660?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDR8MHwxfHNlYXJjaHwyfHxzbWlsaW5nJTIwbWF0dXJlJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzgwMTM5MzV8MA&ixlib=rb-4.1.0&q=85" },
    { id: "brother", name: "Brother", rel: "Secondary contact", phone: "+91 · ends 7102", img: "https://images.unsplash.com/photo-1628619487925-e9b8fc4c6b08?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTJ8MHwxfHNlYXJjaHwyfHxzbWlsaW5nJTIweW91bmclMjBtYW4lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzgwMTM5MzV8MA&ixlib=rb-4.1.0&q=85" },
];

export const SOS = ({ onBack, userName }) => {
    const { speak } = useTTS();
    const [progress, setProgress] = useState(0);
    const [sent, setSent] = useState(false);
    const holdRef = useRef(false);
    const rafRef = useRef(null);
    const startRef = useRef(0);

    const tick = () => {
        if (!holdRef.current) return;
        const elapsed = Date.now() - startRef.current;
        const p = Math.min(1, elapsed / 3000);
        setProgress(p);
        if (p >= 1) {
            setSent(true);
            holdRef.current = false;
            speak(`Emergency alert sent. ${userName} may need help. Location shared with Mother and Brother.`);
            return;
        }
        rafRef.current = requestAnimationFrame(tick);
    };

    const begin = () => {
        if (sent) return;
        holdRef.current = true;
        startRef.current = Date.now();
        rafRef.current = requestAnimationFrame(tick);
    };
    const end = () => {
        holdRef.current = false;
        cancelAnimationFrame(rafRef.current);
        if (!sent) setProgress(0);
    };

    useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

    const reset = () => { setSent(false); setProgress(0); };

    return (
        <div className="screen-enter flex-1 flex flex-col pb-24" data-testid="sos-screen">
            <div className="flex items-center justify-between px-5 pt-4">
                <button
                    onClick={onBack}
                    data-testid="sos-back-btn"
                    aria-label="Back"
                    className="glass rounded-full w-10 h-10 flex items-center justify-center text-white tap-feedback"
                >
                    <ArrowLeft size={18} />
                </button>
                <div className="glass rounded-full px-3 py-1.5 flex items-center gap-2">
                    <ShieldAlert size={12} className="text-[#FF453A]" />
                    <span className="text-[11px] font-mono uppercase tracking-widest text-white/80">Emergency</span>
                </div>
                <div className="w-10" />
            </div>

            {/* Status indicators */}
            <div className="px-5 mt-4 grid grid-cols-3 gap-2" data-testid="sos-status">
                {[
                    { icon: MapPin, label: "GPS", value: "Active" },
                    { icon: Users, label: "Contacts", value: "2 saved" },
                    { icon: Wifi, label: "Network", value: "4G · Strong" },
                ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="glass rounded-2xl p-3 flex flex-col items-start gap-1">
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#4FFFA0] animate-pulse" />
                            <Icon size={12} className="text-white/60" />
                        </div>
                        <p className="text-[10px] uppercase tracking-wider text-white/40">{label}</p>
                        <p className="text-xs font-semibold text-white">{value}</p>
                    </div>
                ))}
            </div>

            {/* Big hold button */}
            <div className="flex-1 flex flex-col items-center justify-center px-6">
                <button
                    onPointerDown={begin}
                    onPointerUp={end}
                    onPointerLeave={end}
                    onPointerCancel={end}
                    data-testid="sos-hold-btn"
                    aria-label="Hold for 3 seconds to send emergency alert"
                    className="relative w-56 h-56 rounded-full flex items-center justify-center tap-feedback outline-none"
                >
                    <span className="absolute inset-0 rounded-full bg-[#FF453A]/30 blur-3xl" />
                    <span className="absolute inset-0 rounded-full bg-[#FF453A]/20 animate-pulse-ring" />
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="46" stroke="rgba(255,255,255,0.08)" strokeWidth="4" fill="none" />
                        <circle
                            cx="50" cy="50" r="46"
                            stroke={sent ? "#4FFFA0" : "#FF453A"}
                            strokeWidth="4" fill="none"
                            strokeLinecap="round"
                            strokeDasharray={`${2 * Math.PI * 46}`}
                            strokeDashoffset={`${2 * Math.PI * 46 * (1 - progress)}`}
                            style={{ transition: "stroke-dashoffset 60ms linear" }}
                        />
                    </svg>
                    <span
                        className={`relative w-44 h-44 rounded-full flex flex-col items-center justify-center text-white font-display font-bold text-2xl select-none ${
                            sent ? "bg-[#4FFFA0] text-[#0A0A0F]" : "bg-gradient-to-br from-[#FF453A] to-[#B91C1C] animate-danger-pulse"
                        }`}
                    >
                        {sent ? "SENT" : "SOS"}
                        <span className={`text-[10px] font-mono font-medium tracking-widest mt-1 ${sent ? "text-[#0A0A0F]/70" : "text-white/80"}`}>
                            {sent ? "HELP IS COMING" : "HOLD 3s"}
                        </span>
                    </span>
                </button>

                <p className="text-center text-sm text-white/60 mt-6 max-w-[260px]" data-testid="sos-help-text">
                    {sent
                        ? "Alert sent. Location shared with your emergency contacts."
                        : "Hold for 3 seconds to send an alert with your live location."}
                </p>
                {sent && (
                    <button
                        onClick={reset}
                        data-testid="sos-reset-btn"
                        className="mt-3 text-xs text-[#4FFFA0] underline underline-offset-4"
                    >
                        Cancel & reset
                    </button>
                )}
            </div>

            {/* Contacts */}
            <div className="px-4 space-y-2" data-testid="sos-contacts">
                {contacts.map((c) => (
                    <div key={c.id} className="glass rounded-2xl p-3 flex items-center gap-3" data-testid={`sos-contact-${c.id}`}>
                        <img src={c.img} alt={c.name} className="w-11 h-11 rounded-full object-cover ring-1 ring-white/10" />
                        <div className="flex-1 min-w-0">
                            <p className="font-display text-sm font-semibold text-white truncate">{c.name}</p>
                            <p className="text-[11px] text-white/50 truncate">{c.rel} · {c.phone}</p>
                        </div>
                        <button
                            aria-label={`Call ${c.name}`}
                            className="w-10 h-10 rounded-full bg-[#4FFFA0] text-[#0A0A0F] flex items-center justify-center tap-feedback"
                        >
                            <Phone size={16} strokeWidth={2.4} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
