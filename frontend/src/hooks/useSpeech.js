import { useCallback, useEffect, useRef, useState } from "react";

// Text-to-speech hook using Web Speech API
export function useTTS() {
    const [speaking, setSpeaking] = useState(false);
    const utterRef = useRef(null);

    const speak = useCallback((text, opts = {}) => {
        if (typeof window === "undefined" || !window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = opts.rate ?? 1;
        u.pitch = opts.pitch ?? 1;
        u.volume = opts.volume ?? 1;
        u.onstart = () => setSpeaking(true);
        u.onend = () => setSpeaking(false);
        u.onerror = () => setSpeaking(false);
        utterRef.current = u;
        window.speechSynthesis.speak(u);
    }, []);

    const stop = useCallback(() => {
        if (typeof window !== "undefined" && window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
        setSpeaking(false);
    }, []);

    useEffect(() => () => stop(), [stop]);

    return { speak, stop, speaking };
}

// Speech recognition hook
export function useSpeechRecognition() {
    const recognitionRef = useRef(null);
    const [listening, setListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [supported, setSupported] = useState(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) return;
        setSupported(true);
        const r = new SR();
        r.lang = "en-US";
        r.interimResults = true;
        r.continuous = false;
        r.onresult = (e) => {
            let text = "";
            for (let i = e.resultIndex; i < e.results.length; i++) {
                text += e.results[i][0].transcript;
            }
            setTranscript(text);
        };
        r.onend = () => setListening(false);
        r.onerror = () => setListening(false);
        recognitionRef.current = r;
    }, []);

    const start = useCallback(() => {
        if (!recognitionRef.current) return;
        setTranscript("");
        try {
            recognitionRef.current.start();
            setListening(true);
        } catch {
            /* already started */
        }
    }, []);

    const stop = useCallback(() => {
        if (!recognitionRef.current) return;
        try { recognitionRef.current.stop(); } catch { /* noop */ }
        setListening(false);
    }, []);

    return { start, stop, listening, transcript, supported };
}
