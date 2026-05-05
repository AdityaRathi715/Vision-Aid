import React, { useEffect, useState } from "react";
import "@/App.css";
import { MobileFrame, StatusBar } from "./components/MobileFrame";
import { BottomTabBar } from "./components/BottomTabBar";
import { Splash } from "./screens/Splash";
import { Onboarding } from "./screens/Onboarding";
import { Home } from "./screens/Home";
import { Camera } from "./screens/Camera";
import { Navigation } from "./screens/Navigation";
import { Reader } from "./screens/Reader";
import { SOS } from "./screens/SOS";
import { Settings } from "./screens/Settings";
import { Toaster } from "./components/ui/sonner";

const STORAGE_KEY = "visionaid_profile_v1";
const SETTINGS_KEY = "visionaid_settings_v1";

const defaultSettings = {
    speechRate: "Normal",
    wakeWord: true,
    highContrast: false,
    haptic: true,
};

function App() {
    const [screen, setScreen] = useState("splash");
    const [userName, setUserName] = useState("");
    const [settings, setSettings] = useState(defaultSettings);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) setUserName(JSON.parse(raw).name || "");
            const s = localStorage.getItem(SETTINGS_KEY);
            if (s) setSettings({ ...defaultSettings, ...JSON.parse(s) });
        } catch {
            /* ignore */
        }
    }, []);

    useEffect(() => {
        try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
    }, [settings]);

    const handleSplashDone = () => {
        setScreen(userName ? "home" : "onboarding");
    };

    const handleName = (n) => {
        setUserName(n);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ name: n })); } catch { /* ignore */ }
        setScreen("home");
    };

    const goTo = (id) => setScreen(id);

    const showTabBar = !["splash", "onboarding"].includes(screen);
    const showStatusBar = screen !== "splash";

    return (
        <div className="App">
            <MobileFrame>
                {showStatusBar && <StatusBar />}
                <div className="flex-1 flex flex-col relative overflow-hidden">
                    {screen === "splash" && <Splash onDone={handleSplashDone} />}
                    {screen === "onboarding" && <Onboarding onSubmit={handleName} />}
                    {screen === "home" && <Home userName={userName} onNavigate={goTo} />}
                    {screen === "camera" && <Camera onBack={() => goTo("home")} />}
                    {screen === "navigation" && <Navigation onBack={() => goTo("home")} />}
                    {screen === "reader" && <Reader onBack={() => goTo("home")} />}
                    {screen === "sos" && <SOS onBack={() => goTo("home")} userName={userName || "User"} />}
                    {screen === "settings" && (
                        <Settings
                            onBack={() => goTo("home")}
                            settings={settings}
                            setSettings={setSettings}
                            userName={userName || "Friend"}
                            onRename={() => setScreen("onboarding")}
                        />
                    )}
                </div>
                {showTabBar && (
                    <BottomTabBar
                        current={["home","navigation","reader","sos","settings"].includes(screen) ? screen : "home"}
                        onChange={goTo}
                    />
                )}
            </MobileFrame>
            <Toaster theme="dark" position="top-center" />
        </div>
    );
}

export default App;
