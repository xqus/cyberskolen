# Cyberskolen

Free Norwegian courses in digital safety, published on [Ghost](https://ghost.org).
This repo holds both the **Ghost theme** and the **course content**. GitHub Actions push them to Ghost:

| What changed on `main` | What happens |
|---|---|
| `theme/**` | The theme is checked with gscan, zipped, uploaded and made the active theme in Ghost. |
| `content/**` | Only the changed lesson and course files are sent to Ghost, as **drafts**. Unchanged ones are skipped. Nothing is ever published automatically. |
| `ghost/routes.yaml` | The routes file is uploaded to Ghost, but only if it differs from the one Ghost has. |
| anything else | Nothing. |

Only GitHub holds the Ghost Admin API key (as an encrypted secret). Nobody else, including Claude, needs it.

## One-time setup

### 1. Create a custom integration in Ghost

1. In Ghost Admin, go to **Settings → Advanced → Integrations**.
2. Click **Add custom integration**, name it `GitHub sync`, and click **Create**.
3. Keep the page open. You need two values from it:
   - **Admin API key** (looks like `6489…:a1b2c3…`, an id, a colon and a long hex secret)
   - **API URL** (looks like `https://your-site.ghost.io`)

Treat the Admin API key like a password: it can change anything on the site. Don't paste it in chats, issues or commits.

### 2. Add the two secrets to GitHub

1. In this repo on GitHub, go to **Settings → Secrets and variables → Actions**.
2. Click **New repository secret** twice:
   - `GHOST_ADMIN_API_URL`: the API URL from step 1, e.g. `https://your-site.ghost.io`
   - `GHOST_ADMIN_API_KEY`: the Admin API key from step 1

### 3. Routes

[`ghost/routes.yaml`](ghost/routes.yaml) is uploaded by the sync workflow whenever it changes (and on a run with scope `all`). Before uploading, the workflow downloads Ghost's current routes file and skips the upload if they match.
If your Ghost site refuses the upload (some hosts don't let integrations change routes), the run says so; then upload the file by hand in **Settings → Labs → Routes → Upload routes file**.

It gives these URLs:

- `/` – front page with the level 1 courses
- `/kurs/` – all courses, as a ladder of levels (template `kurs.hbs`)
- `/workshops/` – all workshops, grouped by difficulty (template `workshops.hbs`)
- `/grunnleggende/` – course overview (a Ghost page)
- `/grunnleggende/hvorfor-akkurat-deg/` – a lesson (a Ghost post), kept out of the front page feed

### 4. First deploy

1. Merge to `main`, or open **Actions → Deploy theme → Run workflow**. This uploads and activates the theme.
2. Open **Actions → Sync lessons and routes to Ghost → Run workflow** with scope `all`. This uploads the routes and creates the course pages and every lesson that is ready (see statuses below) as drafts.
3. In Ghost Admin, look over the drafts and publish what you want live. Also set **Settings → Design → Navigation** (for example `Kurs` → `/kurs/`, `Om` → `/om/`).

The theme setting **"Start url"** (Settings → Design → Theme) decides where the "Start her" buttons go. It defaults to `/grunnleggende/`.

## SEO and sharing pictures

This is automatic for every lesson, workshop step, course page, page and news post, including new ones: the sync attaches the pictures and texts below in Ghost, and nothing has to be made by hand.

The **sharing picture** (og:image / twitter:image) is the item's own picture, drawn by the sync as a 1200 × 630 JPEG without text (`scripts/lib/share.mjs`, Playwright, also in GitHub Actions). A wide picture fills it; a square lesson picture sits in the middle on the plain dark ground. Which picture (`sharePicture` in `scripts/lib/content.mjs`), first match wins:

| Item | Sharing picture |
|---|---|
| Lesson / workshop step | `image:` (a `/assets/img/…` path) → the first lesson illustration in it (`/assets/img/lessons/…`, not Piggen poses) → the course cover |
| Course / workshop page | `image:` → its cover `theme/assets/img/courses/<slug>.svg` |
| Page | `image:` → the first `/assets/img/…` picture in it → Piggen waving |
| News post | `image:` → the first `/assets/img/…` picture in it → the news scene |

So the first picture in a lesson is the one people see when it is shared: put the lesson's main illustration first.

| Ghost field | Lesson / step | Course page | Page, news post |
|---|---|---|---|
| `feature_image` | the sharing picture | the course cover | `image:` (a `/assets/img/…` path is uploaded), else the sharing picture |
| `og_image`, `twitter_image` | the sharing picture | the sharing picture | the sharing picture |
| `meta_title` | «Leksjon – Kurs \| Cyberskolen» | «Kurs – gratis kurs \| Cyberskolen» | «Tittel \| Cyberskolen» |
| `meta_description`, `og_description`, `twitter_description` | from `goals`, position and time | `summary` + lessons and time | `excerpt` |

Workshop steps are members-only, so their description uses only the title and goals, never the step text.
Uploaded file names carry a hash of the source picture, so a picture is only drawn and uploaded again when it changes (bump `SHARE_VERSION` in `scripts/lib/share.mjs` to redraw all). Items already published in Ghost get new pictures and texts only when the sync workflow is run with "update published".

The front page, `/kurs/` and `/workshops/` have no Ghost item of their own. Their pictures are in `theme/assets/img/og/` (`node scripts/og-images.mjs` redraws them), `/kurs/` and `/workshops/` set their tags in a `{{#contentFor "seo"}}` block, and the front page uses the site settings in Ghost (Settings → General → Metadata, X card and Facebook card). `node scripts/og-images.mjs --preview <dir>` draws every item's sharing picture into a folder for a look.

## How content works

```
content/
  grunnleggende/            one folder per course (folder name = URL slug = Ghost tag slug)
    course.md               the course overview page
    01-hvorfor-akkurat-deg.md
    02-passord-som-holder.md
  _examples/
    sjekk-lenken.md         every slide type, never synced; copy from it
```

### Course (`course.md`)

```yaml
---
title: "Grunnleggende"
level: 1               # 1, 2, 3 or "workshop"
difficulty: 1          # workshops only: 1, 2 or 3 (adds #difficulty-N; groups /workshops/)
order: 1               # order within its level on the front page
summary: "Det alle bør kunne …"    # shown on the card and under the title
image: /content/images/…           # optional; a Piggen illustration is used otherwise
goals:                 # optional, shown as "Dette lærer du"
  - "Lage passord som holder"
---
Optional intro text in Markdown.
```

In Ghost this becomes a **page** with the template *Course*, the course tag (e.g. `Grunnleggende`) and the internal tags `#course`, `#level-1` and `#order-01`. The sync also adds `#lessons-NN` (number of lesson files, planned ones too), `#minutes-NNNN` (their total time) and `#coming` (no lesson ready yet). The front page uses them for "8 leksjoner · ca. 2,5 t" and the "Kommer" cards, since the theme can't count draft lessons. A lesson change also re-checks its course page, so the numbers stay current.

The sync also adds the **course plan** to the end of the course page: every lesson file in order, with its title, `minutes` and first goal ("Du lærer å …"), ready or not. The course page turns it into the lesson list, so lessons that aren't synced yet show as "Kommer". The lesson player remembers the slide you're on, so the list can show "Lysbilde 5 av 12" and the "Fortsett" button picks up there.

**Workshops** are courses with `level: "workshop"` and a `difficulty`. They are hands-on and done alone, on the learner's own devices, so each "lesson" is a step (the course page says *Stegene* and *Start workshopen*). They are listed on `/workshops/`, not on the `/kurs/` ladder. Workshops are for (free) members: the sync creates new workshop steps with visibility **Members only**. It only sets this when it creates the post, so you can still change it by hand in Ghost. Course pages and `/workshops/` stay public so visitors can sign up there.

Each course card on the front page has its own scene (`theme/partials/course-art.hbs`, matched on the course slug). A course with a feature image uses that instead; a new course without either gets Piggen pointing.

### Lesson (`NN-slug.md`)

```markdown
---
title: "Hvorfor akkurat deg?"
minutes: 10
status: drafting       # idea → outlined → drafting → review → published
goals:
  - "Forklare hvorfor vanlige folk er mål for svindlere"
---

<p class="cs-eyebrow">Grunnleggende · ca. 10 min</p>

## Hvorfor ==akkurat== deg?

Én eller to setninger om hvorfor dette er viktig.

![Piggen vinker](/assets/img/piggen/piggen-hello.svg)

:::notes
Les mer-teksten: forklaringen en lærer ville sagt høyt.
:::

---

## Sjekkliste

- Første ting du gjør i dag<small>Kort forklaring.</small>
```

- The number in the file name is the lesson order; the rest is the URL slug. Both can be overridden with `order:` and `slug:`.
- A line with only `---` starts a new slide. In Ghost each slide is an HTML card with a divider between them.
- `:::notes` … `:::` is the "Les mer" panel. Every slide should have one (the lessons are self-study, with no audio).
- `==word==` highlights one word in a heading (pink italic).
- An image on its own line becomes a figure. Piggen images (`/assets/img/piggen/…`) get the mascot layout.
- A slide whose heading is **Sjekkliste** turns its list into a checklist saved on the learner's device.
- Quizzes, true/false, "find the red flags", compare and steps are plain HTML. Copy them from [`content/_examples/sjekk-lenken.md`](content/_examples/sjekk-lenken.md).
- **Only lessons with status `drafting`, `review` or `published` are synced.** `idea` and `outlined` stay in the repo.
- Images shipped with the theme are under `/assets/img/`: `piggen/` (40 poses), `illustrations/`, and `kit/` (elements, windows, scenes, backgrounds from the illustration kit).

In Ghost a lesson is a **post** with the template *Lesson*, its course tag first (that makes the URL), and the internal tags `#lesson` and `#order-NN`.

### Standalone pages (`content/pages/*.md`)

Pages like the about page live in `content/pages/`. The file name is the slug (`om.md` → `/om/`). Front matter: `title`, optional `excerpt`, `image` and `template` (for example `about` uses `custom-about.hbs`). They sync as drafts like everything else.

The about page shows an avatar and name from the theme settings (Settings → Design → Theme): **About avatar** (upload an image; without one Piggen is shown), **About name**, **About role** and **About link**.

### Members and newsletter

If members are turned on in Ghost, the theme has its own pages for them (routes in `ghost/routes.yaml`):

- `/meld-deg-pa/` sign up for the newsletter about new courses
- `/logg-inn/` sign in with a magic link
- `/konto/` see the email address, change newsletter settings, sign out

A "Få beskjed om nye kurs" box appears on the front page, the about page and news posts. Turn it off with the theme setting **Newsletter cta**. Course progress never depends on an account.

### Preview a lesson locally

```sh
npm install
npm run preview -- content/grunnleggende/01-hvorfor-akkurat-deg.md
# open preview/hvorfor-akkurat-deg.html in a browser
```

`npm run check` runs the same checks as pull requests: gscan on the theme, a render of every lesson, and a YAML check of `routes.yaml`.

## How the sync decides what to send

1. **Only changed files.** On a push to `main`, the workflow lists the files under `content/` that changed in that push and syncs only those. (If the sync scripts themselves changed, it checks everything.)
2. **Only changed content.** Each item in Ghost carries a short content hash in its code injection footer (`<!-- cyberskolen-sync … -->`). If the hash matches the repo, the item is skipped. A run with scope `all` therefore only touches what actually differs.
3. **Drafts only.** New posts and pages are created as drafts. Updates never change the status.
4. **Published items are held.** If a lesson or course page is already published in Ghost, the sync leaves it alone and says so in the run summary. To push those changes, run **Sync lessons and routes to Ghost** by hand with **update published** ticked.
5. **No deletes.** Deleting or renaming a file never deletes anything in Ghost. The run summary lists it so you can tidy up by hand. (Renaming a lesson's slug creates a new draft.)

The repo is the source of truth. Edits made to synced lessons inside Ghost are overwritten the next time that file changes. Edit the file instead.

Every run writes a table of what it did to the run's summary page in the Actions tab.

You can also run the sync from your own machine:

```sh
export GHOST_ADMIN_API_URL=https://your-site.ghost.io
export GHOST_ADMIN_API_KEY=…            # from the integration
npm run sync -- --all --dry-run         # show what would change
npm run sync -- --all
npm run sync:routes -- --dry-run         # compare routes.yaml with Ghost
```

## Theme

`theme/` is a standard Ghost theme (Ghost 5 and 6), ported from the Cyberskolen mockups and design kit.

| Template | Used for |
|---|---|
| `home.hbs` | Front page: hero with a "find the 3 red flags" email and the three levels, how it works, level 1 courses, news |
| `kurs.hbs` | `/kurs/`: every course by level, then a "Klar til å gjøre det i praksis?" invitation to `/workshops/` |
| `workshops.hbs` | `/workshops/`: every workshop, grouped by difficulty |
| `custom-course.hbs` (*Course*) | Course page: the course's scene, facts, progress, lesson list (done, in progress, next, not started, coming), "Få beskjed" for courses still to come |
| `custom-lesson.hbs` (*Lesson*) | Full-screen slideshow: arrows, swipe, keyboard, dots, "Les mer", checklist |
| `custom-about.hbs` (*About*) | About page with avatar, name, promises and newsletter box |
| `members-signup.hbs`, `members-signin.hbs`, `members-account.hbs` | Newsletter sign-up, sign-in and account |
| `error-404.hbs`, `error.hbs` | Not found (with course suggestions) and other errors |
| `post.hbs`, `page.hbs`, `index.hbs`, `tag.hbs` | News, plain pages, lists |

- Dark first, with light mode when the visitor's device asks for it.
- Fonts: Erode Medium loads from Fontshare; Figtree (body) and JetBrains Mono (fake messages and code only) are bundled. Ghost's own font settings override them if set.
- Learner progress (finished lessons, ticked checklist items, the "Les mer" switch) is stored only in the browser's localStorage. No accounts, no tracking.

Lesson order on course pages is read from the `#order-NN` tags by `assets/js/site.js`, because Ghost cannot sort by tag.
