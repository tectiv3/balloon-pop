# Balloon Pop

Single-file browser balloon-popping game (no dependencies). Also an installable PWA.

Play: https://tectiv3.github.io/balloon-pop/

## Install as an app
- Chrome/Edge: open the link → Install Balloon Pop (address-bar install icon) → runs in its own window without browser chrome.
- Safari (macOS Sonoma+): open the link → File → Add to Dock.
- iOS/Android: Share → Add to Home Screen.

## Features
- 60-second round and infinite mode (separate best scores)
- Special gold balloons with confetti bursts
- Pause with Space / Escape or when switching away; live sliders while paused for balloon speed (0.5×–2×), balloon amount (0.25×–3×) and minimum balloon size (8–90 px)
- 10 synthesized pop sounds played in rotation, plus a bell jingle on special balloons (kept-warm audio graph, no samples)
- Single-pointer input: extra fingers during a gesture are ignored
- Offline-capable via service worker (network-first page, cache-first assets)
