# Mascot sprite source

Run `pnpm run build:mascot` to rebuild the countdown and reveal PNGs and their matching `-idle.png` sprite sheets in `assets/`.

The 38×44 transparent `head-layer.png` contains the pixelated haircut, ears, face, and jaw from the reference portrait. `head-layout.ts` sets the placement and pixel size. `body.ts` draws the shared body and the two lanyard variants on that same grid. Both variants use the same head and body layers.

`idle.ts` draws the ten body poses by shifting the shoulders and rotating the raised arm around the elbow and wrist. The portrait and feet stay fixed. The frame timing lives in `src/components/mascot.css`.

To recreate the head layer from the matching 400×400 local reference PNG, run `pnpm exec tsx scripts/mascot/prepare-head.ts /path/to/reference.png`. For a differently framed portrait, adjust the crop bounds and silhouette coordinates in `prepare-head.ts`. Keep the reference photo outside the repository. The normal rebuild uses the saved head layer and TypeScript drawing data.

To check the decoded pixels of a rebuild against the shipped assets, run `pnpm run build:mascot --out-dir /tmp/mascot-rebuild --compare-dir assets`.
