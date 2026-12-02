# Cyberskolen logo (Pigg-C)

The C in the name is built from Piggen's violet spikes, with the mint "aha" spike on top.

| File | Use |
|---|---|
| `logo-on-dark.svg` | Full logo on dark grounds (the default theme). |
| `logo-on-light.svg` | Full logo on light grounds. |
| `mark.svg` | The spiky C alone, 24 px and up. Works on dark and light. |
| `favicon.svg` | Browser tab icon (heavier outline, no inner highlight). Linked in `partials/head.hbs`. |
| `tile.svg`, `icon-512.png`, `apple-touch-icon.png` | Mark on a dark rounded tile. Upload `icon-512.png` as the Publication icon in Ghost Admin (Settings → Design & branding). |

Header lockup in HTML: put `mark.svg` right before the text "yberskolen" in Erode, with the mark about 1.4× the cap height and almost no gap, so the mark reads as the C.

The wordmark in the SVG files is outlined from Fraunces 600 as a stand-in for Erode Semibold. Generator: `/mnt/project-files/cyberskolen/logo/` (gen.py + final.py).
