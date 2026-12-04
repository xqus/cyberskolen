# Course covers

One cover per course and per workshop, shown on the course cards (`partials/course-art.hbs`). The file name is the course page slug.

- 800 × 400. The cards crop with `object-fit: cover` between about 1.5:1 and 2.4:1, so subjects stay inside x 90–710, y 35–365.
- Transparent ground, so the picture sits on the page colour. No glow, dot grid, vignette or sparkles. The level colour belongs to the page (level tag and border), not the picture.
- Text is outlined from JetBrains Mono, because an SVG shown as `<img>` cannot load web fonts.

The files are generated. Edit the generator in the project files (`illustration-kit/build/courses.py`) and run
`python3 courses.py theme/assets/img/courses theme/assets/fonts` (needs `fonttools` and `brotli`) instead of editing the SVGs by hand.

Workshop covers (and `workshop.svg`, the hub cover used on `/kurs/`'s invitation) come from `illustration-kit/build/workshops.py`:
`python3 workshops.py theme/assets/img/courses theme/assets/fonts`. Workshops are done alone, so each scene shows Piggen working on his own.
