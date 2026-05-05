import React from "react";
import { Home, Compass, BookOpen, Settings, AlertTriangle } from "lucide-react";

const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "navigation", label: "Navigate", icon: Compass },
    { id: "reader", label: "Read", icon: BookOpen },
    { id: "sos", label: "SOS", icon: AlertTriangle, danger: true },
    { id: "settings", label: "Settings", icon: Settings },
];

export const BottomTabBar = ({ current, onChange }) => {
    return (
        <div
            className="absolute bottom-0 inset-x-0 z-40 px-3 pb-3 pt-2"
            data-testid="bottom-tab-bar"
        >
            <div className="glass-strong rounded-[28px] px-2 py-2 flex items-center justify-between">
                {tabs.map((t) => {
                    const Icon = t.icon;
                    const active = current === t.id;
                    return (
                        <button
                            key={t.id}
                            onClick={() => onChange(t.id)}
                            aria-label={t.label}
                            data-testid={`tab-${t.id}`}
                            className={`tap-feedback flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-2xl transition-all duration-200 ${
                                active
                                    ? t.danger
                                        ? "bg-[#FF453A]/15 text-[#FF453A]"
                                        : "bg-[#4FFFA0]/15 text-[#4FFFA0]"
                                    : "text-white/60 hover:text-white/90"
                            }`}
                        >
                            <Icon size={20} strokeWidth={2} />
                            <span className="text-[10px] font-medium tracking-wide">{t.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
