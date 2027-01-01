# Balloon Pop

Single-file browser balloon-popping game (no dependencies). Also an installable PWA.

Play: https://tectiv3.github.io/balloon-pop/

## Install as an app
- Chrome/Edge: open the link → Install Balloon Pop (address-bar install icon) → runs in its own window without browser chrome.
- Safari (macOS Sonoma+): open the link → File → Add to Dock.
- iOS/Android: Share → Add to Home Screen.

## Features
- 60-second round, infinite mode, Animals mode (recorded animal calls) and Talking animals mode (spoken names); separate best scores
- Menu language switcher for spoken names: EN, RU, or Both (Both alternates English / Russian on every tap)
- Special gold balloons (a unicorn in Animals mode) with confetti bursts and a bell jingle
- On-screen Pause / End buttons (touch-friendly, works on iPad), Pause with Space / Escape, or automatic pause when switching away
- Pause-panel controls: balloon speed (0.5×–2×), balloon amount (0.25×–3×), minimum balloon size (8–90 px), and Multi-touch: Block (one finger at a time) or Allow
- 10 synthesized pop sounds played in rotation, plus a bell jingle on special balloons/unicorns
- 15 animals (cow, dog, cat, duck, pig, sheep, frog, horse, rooster, hen, owl, bird, lion, elephant, goat) with recorded calls from freesound (CC0 / CC BY 4.0 — see sounds/CREDITS.md) and spoken names — English voiced by Underdog Woof (underdog.ai, non-commercial license), Russian by macOS `say`
- Single-pointer input: extra fingers during a gesture are ignored
- Offline-capable via service worker (network-first page, cache-first assets)
