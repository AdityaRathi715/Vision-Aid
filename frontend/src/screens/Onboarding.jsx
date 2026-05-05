import React, { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export const Onboarding = ({ onSubmit }) => {
    const [name, setName] = useState("");
    const trimmed = name.trim();

    const handle = (e) => {
        e.preventDefault();
        if (!trimmed) return;
        onSubmit(trimmed);
    };

    return (
        <div className="screen-enter flex-1 flex flex-col justify-between px-7 pt-4 pb-10" data-testid="onboarding-screen">
            <div className="flex-1 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass self-start mb-8">
                    <Sparkles size={14} className="text-[#4FFFA0]" />
                    <span className="text-[11px] tracking-wider uppercase font-medium text-white/70">Welcome aboard</span>
                </div>

                <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight">
                    Let&apos;s make <span className="neon-text">VisionAid</span> feel like yours.
                </h2>
                <p className="mt-4 text-sm text-white/55 leading-relaxed">
                    I&apos;ll use your name to greet you and to let your emergency contacts know who&apos;s sending an alert.
                </p>

                <form onSubmit={handle} className="mt-10">
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-white/40 mb-2" htmlFor="user-name">
                        Your name
                    </label>
                    <div className="glass rounded-2xl px-5 py-4 flex items-center gap-3 focus-within:ring-2 focus-within:ring-[#4FFFA0]/40 transition">
                        <input
                            id="user-name"
                            autoFocus
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Priya"
                            className="flex-1 bg-transparent outline-none font-display text-2xl text-white placeholder:text-white/25"
                            data-testid="onboarding-name-input"
                            aria-label="Your name"
                            maxLength={24}
                        />
                        <button
                            type="submit"
                            disabled={!trimmed}
                            data-testid="onboarding-submit-btn"
                            aria-label="Continue"
                            className={`tap-feedback w-11 h-11 rounded-full flex items-center justify-center transition-all ${
                                trimmed
                                    ? "bg-[#4FFFA0] text-[#0A0A0F] animate-glow-pulse"
                                    : "bg-white/5 text-white/30"
                            }`}
                        >
                            <ArrowRight size={20} strokeWidth={2.4} />
                        </button>
                    </div>
                </form>
            </div>

            <p className="text-[11px] text-white/35 text-center leading-relaxed">
                Stored locally on this device. Nothing leaves your phone.
            </p>
        </div>
    );
};
