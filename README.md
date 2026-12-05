# WeRide landing page

Standalone React 18, Vite, Tailwind CSS, and Framer Motion site. The palette in `tailwind.config.js` matches the app's Ember theme and the latest iPhone captures in `docs/Latest_screen/`. The captures use a consistent crop and responsive WebPs, with AVIF variants for the hero.

## Run locally

From the repository root with Node.js 20.19+ on the 20.x line or Node.js 22.12 or later:

```sh
npm install
npm run dev
npm run build
npm run preview
```

The production build prerenders the page and hydrates its controls in the browser. Generated bundles go to `dist/`. Build and audit scratch artifacts go in `.publish/`.

## Maintain content

- Keep engineering claims scoped to the named module or test.
- Until a distribution-ready Android build has a verified URL, the availability section links to the on-page ride demo. For a signed APK, set `VITE_ANDROID_APK_URL` to a direct HTTPS download outside the source host or a bundled `/downloads/*.apk` path. Use a build configured for its intended public backend.
- Update the canonical URL, social metadata, sitemap, and robots file together if the site moves.
- Footer Privacy and Terms are project notes.

## Feature map and road-to-map preview

- `src/featureRoads.js` defines the stops and the connected road graph. Feature navigation is a schematic, and the destination cards use actual app screen captures.
- The road-to-map preview plays once when visible, pauses offscreen, and can be replayed. Its schematic route shares the centerline traced from the generated overhead scene.
- The following assets were created with built-in ImageGen from `public/assets/western-ghats.webp` and optimized as WebP.

- `public/assets/ghats-plate.webp` — Edit the supplied landscape photograph of a motorcycle crew in the Western Ghats at dawn. Create a clean plate for a short camera animation by removing the three riders and motorcycles. Reconstruct the asphalt and lane edge under them with consistent geometry and road texture. Preserve the exact camera, framing, valley, light, trees, guardrail, vanishing point and composition. The road keeps curving right in the same place. Landscape 16:9, full bleed. No text, no graphic overlays, no marks.
- `public/assets/ghats-aerial.webp` — Create a photorealistic top-down drone photograph for a cinematic match cut, the next overhead shot of the same Western Ghats bend in the supplied dawn road photo. Look straight down, without horizon, at a dark grey asphalt hillside road winding through dense deep green forest, with faint dawn haze beyond the canopy. Match this precise landscape composition for a route overlay: the road enters at bottom-left (about 24% from left, bottom edge), curves gently through the lower centre (45% left, 74% down), then swings right through the middle-right (71% left, 56% down), arcs around a shoulder (76% left, 33% down), and continues out near the top middle (55% left, top edge). Make the asphalt continuously visible with no branches or intersections, and leave generous richly textured forest on both sides. Authentic narrow Indian mountain road with soft paved edge lines and a guardrail on the outside. No vehicles, people, letters, interface, watermarks or drawn route. Wide 16:9 landscape.
- `public/assets/ghats-rider.webp` — Create a transparent isolated cutout asset for website animation based on the closest touring motorcyclist in the supplied Western Ghats photo. Recreate that black adventure motorcycle with side panniers, red rear running light and helmeted rider in black riding gear, from behind in a centred slightly elevated rear three-quarter angle. The rider is riding away from camera with feet on pegs, leaning just slightly into a right curve, realistic tires and silhouette, complete subject fully within frame from helmet to wheel. Match the soft dawn lighting in the reference. Sharp clean edges and true alpha transparency, no ground or scenery, no other riders, no text, no white outlines. Frame the single upright motorcycle tightly with room on every side.
