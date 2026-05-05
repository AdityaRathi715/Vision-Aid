import React from "react";

export const MobileFrame = ({ children }) => {
    return (
        <div
            className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6"
            style={{
                background:
                    "radial-gradient(60% 60% at 20% 10%, rgba(79,255,160,0.08) 0%, transparent 60%), radial-gradient(50% 50% at 80% 90%, rgba(10,132,255,0.10) 0%, transparent 55%), #050507",
            }}
            data-testid="mobile-frame-wrapper"
        >
            {/* Ambient decor outside the phone */}
            <div className="hidden lg:block absolute left-8 top-10 text-white/50 font-display tracking-widest text-xs uppercase">
                VisionAid · Mobile Prototype
            </div>
            <div className="hidden lg:block absolute right-8 bottom-10 text-white/30 font-mono text-[10px]">
                v1.0 · academic demo build
            </div>

            <div
                className="relative w-full max-w-[420px] h-[860px] max-h-[92vh] rounded-[44px] phone-shell ring-1 ring-white/10 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col grain"
                data-testid="mobile-frame-device"
            >
                {/* Notch */}
                <div className="absolute left-1/2 -translate-x-1/2 top-2 w-32 h-7 bg-black rounded-full z-50 flex items-center justify-end pr-3">
                    <div className="w-2 h-2 rounded-full bg-neutral-800 ring-1 ring-white/10" />
                </div>
                {children}
            </div>
        </div>
    );
};

export const StatusBar = () => {
    const [time, setTime] = React.useState(() => {
        const d = new Date();
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    });
    React.useEffect(() => {
        const t = setInterval(() => {
            const d = new Date();
            setTime(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
        }, 30000);
        return () => clearInterval(t);
    }, []);
    return (
        <div className="flex items-center justify-between px-8 pt-3 pb-1 text-[12px] font-medium text-white/90 select-none">
            <span className="font-mono">{time}</span>
            <div className="flex items-center gap-1.5">
                <svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 9l1-1 1 1M3 7l2-2 2 2M6 5l2-2 2 2M9 3l2-2 2 2" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M7 9c-2 0-3.5-1-5-2.5C3 5 5 4 7 4s4 1 5 2.5C10.5 8 9 9 7 9z" stroke="white" strokeWidth="1.2"/><circle cx="7" cy="6.5" r="1" fill="white"/></svg>
                <div className="flex items-center gap-0.5">
                    <span className="text-[10px]">92</span>
                    <div className="w-6 h-2.5 rounded-[3px] border border-white/70 relative">
                        <div className="absolute inset-[1px] right-[1px] bg-[#4FFFA0] rounded-[1px]" style={{ width: "88%" }} />
                    </div>
                </div>
            </div>
        </div>
    );
};
