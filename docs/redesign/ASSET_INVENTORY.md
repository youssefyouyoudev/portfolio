# Assets and rights
- The owner supplied the original transparent YY ribbon, founder-original.png and two layout references. The references informed composition only. The portrait is served by Next Image using the original file with cover cropping.
- frontend/public/brand/ribbon-{dark,light}.svg contain five paths traced from the owner's PNG. Navbar Brand pairs either mark with a live Manrope wordmark. app/favicon.ico and public/apple-touch-icon.png use the dark mark. ribbon-still.webp is the transparent rest frame rendered by Chromium from ribbon.ts.
- dark and light 768/1536 WebP scenery plates were generated with the built-in image tool using the approved art direction. Fictional architectural scenery, no third-party photography or remote asset service. atlas.svg is original procedural artwork.
- ERPlus and project imagery come through the existing publication-approved gallery in lib/commercial-cases.ts. The reviewed seed is content/case-studies.json. Captures illustrate the product and demo data, not commercial outcomes. No rights to redistribute those assets separately are assumed.
- Fontsource Instrument Serif, Manrope Variable and IBM Plex Sans Arabic are self-hosted. Each package ships the SIL Open Font License in LICENSE. Three.js including its example utilities is MIT. Lucide React icons are ISC with attribution terms in the package. Preserve dependency license notices when distributing.

## Rendering optimizations
Ten new lossless WebP textures in frontend/public/brand are generated from the original CSS lighting formulas. Run `node scripts/build-renaissance-layers.mjs` from frontend to reproduce edge and top fades, shelf shadow, both studio lighting washes, form and page-header lighting. Combined size is 15,950 bytes. The original architecture plates, founder, product screenshots, geometry and materials were left intact. The orbit and glint are inline SVG in Sculpture.tsx.

## Visual review candidate
The ribbon renderer now produces both ribbon-still.webp and ribbon-still-light.webp. The stills are transparent frame captures of the same traced WebGL mesh. The updated lighting generator also creates desk-light.webp, desk-dark.webp and keyboard.webp. The masthead engraving uses the original five traced paths. summit.svg adds an original illustrated foreground to the Atlas closing panel. The review directory contains local Chromium captures only.
