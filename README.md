# pwa-template
Augy Studios PWA sites template
Note: The `/api` folder is meant for Vercel serverless functions. Remove if not required.

## Liquid glass

The HUD at the top is liquid glass, to
[docs/liquid-glass-spec.md](docs/liquid-glass-spec.md): it bends the clock
canvas behind it, drawn by `liquid-glass.js`, which needs WebGL2. Without it
the frosted CSS glass shows. `liquid-glass.js`, `glass-page.js`, `glass-blobs.js` and
`liquid-glass.css` are copied from the spec unchanged; `glass.js` says what is
glass here. Graphics Low in the HUD brings back the frosted glass.
