import React from "react";
import { ArrowLeft, Gauge, Mic, Contrast, Vibrate, ChevronRight, User } from "lucide-react";
import { Switch } from "../components/ui/switch";

export const Settings = ({ onBack, settings, setSettings, userName, onRename }) => {
    const Row = ({ icon: Icon, title, desc, id, children }) => (
        <div className="glass rounded-2xl p-4 flex items-center gap-4" data-testid={`settings-row-${id}`}>
            <div className="w-10 h-10 rounded-xl bg-[#4FFFA0]/15 text-[#4FFFA0] flex items-center justify-center shrink-0">
                <Icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-display text-sm font-semibold text-white">{title}</p>
                <p className="text-[11px] text-white/50 mt-0.5 leading-snug">{desc}</p>
            </div>
            {children}
        </div>
    );

    return (
        <div className="screen-enter flex-1 flex flex-col pb-24 overflow-y-auto no-scrollbar" data-testid="settings-screen">
            <div className="flex items-center gap-3 px-5 pt-4">
                <button
                    onClick={onBack}
                    data-testid="settings-back-btn"
                    aria-label="Back"
                    className="glass rounded-full w-10 h-10 flex items-center justify-center text-white tap-feedback"
                >
                    <ArrowLeft size={18} />
                </button>
                <div>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Preferences</p>
                    <h3 className="font-display text-2xl font-bold text-white leading-tight">Settings</h3>
                </div>
            </div>

            {/* Profile */}
            <button
                onClick={onRename}
                data-testid="settings-profile-row"
                className="mx-4 mt-4 glass-strong rounded-3xl p-4 flex items-center gap-4 tap-feedback text-left hover:bg-white/[0.09] transition"
            >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4FFFA0] to-[#3AD686] text-[#0A0A0F] font-display text-2xl font-bold flex items-center justify-center">
                    {userName.slice(0, 1).toUpperCase()}
                </div>
                <div className="flex-1">
                    <p className="font-display text-lg font-bold text-white">{userName}</p>
                    <p className="text-[11px] text-white/50 flex items-center gap-1"><User size={11}/> Personal profile · tap to edit</p>
                </div>
                <ChevronRight size={18} className="text-white/40" />
            </button>

            {/* Sliders / Toggles */}
            <div className="px-4 mt-4 space-y-2.5">
                <Row icon={Gauge} title="Speech speed" desc="How fast VisionAid speaks to you" id="speech">
                    <div className="flex items-center gap-2">
                        {["Slow", "Normal", "Fast"].map((s) => (
                            <button
                                key={s}
                                onClick={() => setSettings((v) => ({ ...v, speechRate: s }))}
                                data-testid={`settings-speech-${s.toLowerCase()}`}
                                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                                    settings.speechRate === s
                                        ? "bg-[#4FFFA0] text-[#0A0A0F]"
                                        : "bg-white/5 text-white/60 hover:bg-white/10"
                                }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </Row>

                <Row icon={Mic} title="Wake word" desc='Activate by saying "Hey Vision"' id="wake">
                    <Switch
                        checked={settings.wakeWord}
                        onCheckedChange={(v) => setSettings((s) => ({ ...s, wakeWord: v }))}
                        data-testid="settings-wakeword-toggle"
                    />
                </Row>

                <Row icon={Contrast} title="High contrast" desc="Maximum contrast & larger text" id="contrast">
                    <Switch
                        checked={settings.highContrast}
                        onCheckedChange={(v) => setSettings((s) => ({ ...s, highContrast: v }))}
                        data-testid="settings-contrast-toggle"
                    />
                </Row>

                <Row icon={Vibrate} title="Haptic feedback" desc="Vibrate on important alerts" id="haptic">
                    <Switch
                        checked={settings.haptic}
                        onCheckedChange={(v) => setSettings((s) => ({ ...s, haptic: v }))}
                        data-testid="settings-haptic-toggle"
                    />
                </Row>
            </div>

            <div className="px-4 mt-5">
                <div className="rounded-2xl border border-dashed border-white/10 p-4 text-center">
                    <p className="text-[11px] font-mono uppercase tracking-widest text-white/40">Build</p>
                    <p className="mt-1 text-xs text-white/60">VisionAid · v1.0.0 · Academic demo</p>
                </div>
            </div>
        </div>
    );
};
