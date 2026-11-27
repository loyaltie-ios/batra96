# Batra pattern drafts

## Fill editor (v3)

Open `/?studio=patterns&card=hero` to select the existing first screen. The newly referenced Figma frame 393:4148 has not been imported: the Figma connector returned its Starter-plan read limit. Keep this distinction until a design export is supplied.

Solid, linear and radial fills are independent of the animated pattern. Gradients support 2–8 editable color stops, per-stop alpha/position, global fill alpha, repeat, center dragging, linear angle/transition length and elliptical radii. CSS gradients require no canvas or additional assets. Color handles support pointer dragging and arrow/Home/End keyboard controls. Background settings render identically in draft and published modes, including fill-only configurations.

Exports use `batra-patterns-v3`; v1/v2 imports and the existing browser storage key are retained. Numeric values, colors, stop count and fill type are normalized on import. Preview iframes remount when the selected phone width changes, so the 320px composition initializes at the requested width. The first screen's structural lines have a separate `mix-blend-mode:multiply` layer; text and images do not inherit that blend.

Open `/?studio=patterns`. This loads the editor dynamically; the normal visitor page does not read browser drafts or load the editor's pattern library.

Drafts use `localStorage` key `batra-pattern-draft-v1`, isolated to the current browser and origin. Exported JSON uses `format: batra-patterns-v1`; `cards` keys are stable IDs defined in `patterns.jsx`. Import validates IDs, effects, colors, booleans and numeric ranges. There is no public publishing endpoint in the editor. Receive the user's exported file, validate it and review on desktop/mobile before applying it to a later production version.

The original library implementations come from React Bits' JS-CSS registry at `https://reactbits.dev/r/<Name>-JS-CSS`: Dither, DotGrid, ShapeGrid, GradientASCII, ShapeWaves and PixelBlast. PatternWaves uses the source supplied by the user. Magic UI AnimatedGridPattern comes from `https://magicui.design/r/animated-grid-pattern.json`; its Tailwind utility dependency is replaced by local CSS and its `cn` helper by a simple class-name joiner. License copies are under `public/licenses/`.

Pattern engines are lazy-loaded and mounted only while their target is near the viewport. ShapeWaves requires a compatible WebGPU/browser environment and reports a fallback notice through `onError`. Browser errors are contained per layer so the site's text remains visible. The editor respects reduced motion, preserves the visitor copy and clips decorative layers inside each card.

## Positioning and masks (v2)

The editor supports full-surface panning with overscan, top/bottom/left/right presets, zoom, four independent edge fades and a movable elliptical text-protection mask. Set all fades to zero to retain full opacity across the whole card. PatternWaves and ShapeWaves disable their built-in edge fades in the studio. The two drag modes use pointer capture and cancel on pointercancel/blur; sliders provide an alternative to dragging.

Fill overrides apply only in the studio, preserve the card border and restore the original inline background on reset/unmount. Nested tariff headers are separate targets from their parent tariff cards. Existing v1 JSON and browser drafts migrate to normalized v2 settings; exports use batra-patterns-v2. The storage key remains batra-pattern-draft-v1 for continuity.

SurfaceShader is original local GLSL inspired by public Craftwork Studio previews, not an integration of Craftwork's paid source. Three groups provide 12 gradient palettes/forms, 6 glass variants and 5 dither variants, with editable colors, angle, warp, contrast, detail/pixel size, grain and refraction. See shaderPresets.js. No external iframe or Craftwork runtime is loaded.
