# 一二布布之家 · V0.9

[Open in StackBlitz](https://stackblitz.com/github/chongwenyin006-ux/YierBubu-Home-2026)

25 rooms, default living room and direct navigation. V0.7 adds custom vector models and CSS animation for white Lexus IS 300/500, black Lexus LC 500 and white Myvi with plate W8331M. These use fixed colors, per-vehicle condition, and the existing travel/repair/wash controls. They are new vector adaptations, not the previously generated GIF files. Separate Shawn and Elyn studies include personalized backgrounds and a local 5/15/25/45-minute focus timer. Leaving the study resets its timer. The companion is local only; no cross-device synchronization.

Run npm install and npm run dev, or npm run build.

V0.8 adds snack pantry inventory, game room and home cinema. The game room opens the existing external Snack Sneak game and includes distinct local practice modes for eight-target snack search (20/50/100 tiles) and pillow clicking. These are not replacements for the earlier standalone multiplayer games. Cinema displays simulated scenes, not actual films. Snack inventory is local. No cross-device synchronization.

V0.8.1: redraws the living room as a detailed SVG environment with patterned wall and rug, furniture, garden view, shadows, gradients and decorative details. Furniture is directly clickable through hotspots, with optional interaction hints. TV can be switched on/off. Other rooms retain their existing illustrations; global styling is polished. Browser runtime not verified.

V0.8.2 adds custom illustrated navigation/action icons, compact chat and action dock, enhanced living-room decoration, animated window weather, TV glow, pet walking and heart feedback, and approximate sitting/watching positions using the original stickers. This is still vector artwork, not a full hand-painted asset pack; other rooms retain earlier backgrounds. Source-level integration checks only; browser runtime not verified.

V0.9: 25-space floor plan with three zones, adjacent-room navigation and specific fixture layouts for every space. The garage has three dedicated car bays. Original GIFs are supported through public/vehicles/lexus-is.gif, lexus-lc.gif and myvi.gif, or local IndexedDB import in the garage. Binary GIFs are not yet committed; the app uses vector fallback until imported. The GIFs retain their original background. Runtime not verified.

## V0.9.2
Adds an illustrated shutter overlay, per-vehicle headlight glow, animated departures and returns, timed wash/repair effects and compact vehicle controls. Original GIF and transparent parked assets are unchanged; previously imported V0.9.1 asset packs remain compatible. Car door panels are not animated separately. The standalone preview passed Chromium interaction checks; the full StackBlitz app has not been browser-tested.

## V0.9.3
New drawn SVG environments for workshop, wash and front courtyard; connected vehicle destinations including garden; persistent car locations and trip count, empty parking bays, boarding state and original-animation collection display. Existing V0.9.1 asset pack is unchanged. Boarding is a local visibility/state effect, not a custom entry animation; photo mode is a framed display for screenshots. Source integration checked; full browser runtime not verified.

## V0.9.4 — Manual ignition
All parked vehicle animations default to a static PNG frame decoded from the existing GIF or WebP. Start Engine activates the selected vehicle, Stop Engine returns it to still imagery, and driving requires ignition. Selecting a different vehicle, entering another room or starting service resets ignition. Arrival animation completes the initiated journey before stopping. Vehicle selection thumbnails and photo display are static. Original assets and local import format are unchanged. Source integration verified; full browser runtime not tested.
