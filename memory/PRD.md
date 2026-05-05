# VisionAid — Product Requirements Document

## Original Problem Statement
Premium, mobile-app-style website for a final-year major project named **VisionAid** — an AI-powered navigation assistant for visually impaired users. Replicates a mobile app UI inside a browser with a dark, futuristic, accessibility-first interface (dark #0A0A0F, neon green #4FFFA0, glassmorphism, WCAG contrast, smooth animations).

## User Personas
- **Primary**: Visually impaired users relying on voice + audio cues for navigation, object detection, text reading, and emergencies.
- **Secondary**: Academic reviewers evaluating the final-year project (demo audience).
- **Tertiary**: Emergency contacts (family) receiving SOS alerts.

## Stack & Architecture
- **Frontend-only** React SPA (CRA + craco + Tailwind + Shadcn UI)
- State-based screen manager inside a centered mobile phone frame (420×860)
- Web Speech API for TTS + STT (graceful fallback when unsupported)
- LocalStorage for profile + settings persistence
- Backend kept as-is (status check template, unused by app)

## Core Requirements (static)
1. Splash screen with glowing ring + progress bar
2. Onboarding: name entry saved locally
3. Home: greeting, large mic, 4 feature tiles + bottom tab bar
4. Camera: simulated object detection with animated bounding boxes + TTS caption
5. Navigation: abstract map + direction card + info cards + repeat
6. Text Reader: OCR-highlighted text with play/pause/restart + progress
7. SOS: hold-to-send 3 sec button + status chips + contact cards
8. Settings: speech speed, wake word, high contrast, haptic toggles + rename

## What's Been Implemented — 2026-02 (v1.0)
- All 8 screens above with data-testid coverage
- Glassmorphic mobile-phone device frame with notch + status bar
- Animated splash (glowing pulse rings), onboarding with autofocus input
- Home: voice command parsing (camera/navigate/read/sos/settings keywords)
- Camera: 3 rotating frame sets, danger alert strip, confidence labels, scanner line, live TTS caption
- Navigation: SVG route overlay on dark map, live user dot, info cards (ETA/distance/temp)
- Reader: word-by-word highlighting synced with TTS speech
- SOS: 3-second radial-progress hold gesture → SENT state with success speech
- Settings: Shadcn Switch + segmented speech-rate control; profile row supports rename
- Outfit + Inter Google Fonts, Tailwind custom animations (pulse-ring, scan, glow-pulse, danger-pulse, shimmer)
- Web Speech API hooks with null-safe headless fallback

## Testing Status
- Testing agent iteration 1: **100% frontend pass**, 0 console errors, all 13 acceptance criteria verified.

## Backlog (Next)
### P1 — Polish
- Add aria-live regions for reader/camera dynamic text
- Add aria-checked to toggles
- Add touchstart/touchend fallback for SOS hold on non-pointer devices

### P2 — Optional extras
- Real camera access with MediaPipe/TF-Lite object detection (replace simulated)
- Real OCR via Tesseract.js or GPT-4o vision on uploaded image
- Wake-word detection ("Hey Vision")
- Multiple languages (Hindi, Marathi) for TTS
- Haptic vibration API wiring
- Share alert via Web Share API with real GPS coordinates

### P3 — Productionization
- Convert to PWA (installable, offline manifest, service worker)
- Onboarding tutorial carousel explaining each feature
- Settings persistence to backend once auth is added
