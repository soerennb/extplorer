# eXtplorer 3 Design

This document records the visual identity of eXtplorer 3: tokens and type, the
component and dialog system, motion, the logo, the animated logo and its login variant. Read it
before you add a logo to a new surface, change brand colors or add motion.

## Brand foundations

### Color tokens

The UI tokens live in `public/assets/css/ui.css` (`:root` and `[data-bs-theme="dark"]`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ext-ink-950` / `--ext-ink-900` | `#0a142b` / `#101d3a` | same | Brand navy, dark surfaces |
| `--ext-blue-600` | `#2563eb` | same | Primary actions, the "e" in the wordmark |
| `--ext-blue-500` | `#3b82f6` | same | Folder gradient start |
| `--ext-orange-500` / `-600` | `#f97316` / `#ea580c` | same | The "X", one accent per view |
| `--ext-canvas` | `#eef2f8` | `#0a1120` | Page background |
| `--ext-surface` | `#ffffff` | `#111a2c` | Cards, panels |
| `--ext-muted` | `#52627a` | `#9fb0ca` | Secondary text |
| `--app-brand-gradient` | `#0c1933 → #142c58 → #1d3f7d` | `#091224 → #102346 → #173363` | Navbar, login side panel |

Orange is the action and identity accent. Keep it to the X and to rare,
deliberate highlights. It is never a second primary color.

### Type, shape and depth

- **Font:** Plus Jakarta Sans (variable, weights 200 to 800, OFL-1.1). It is self-hosted from
  `@fontsource-variable/plus-jakarta-sans` as two WOFF2 subsets (latin and latin-ext, which covers
  Slovak). Token: `--ext-font-sans`, with Segoe UI and the system stack as fallback. We self-host
  because Segoe UI does not exist on Linux or Android, where the UI used to fall back to DejaVu Sans.
  The font is recorded in `scripts/vendor-assets.json` and in the inventory in
  `docs/dependency-updates.md`.
- **Type scale:** body 15px (`0.9375rem`), line-height 1.55; controls 14px; small text 13px; badges and
  notes 12px; dialog titles 18px at weight 700; headings use `letter-spacing: -0.018em` and `text-wrap: balance`. Section labels
  (`.dropdown-header`, sidebar headings) are 11px, uppercase, tracking 0.08em. Sizes, counts and
  dates use tabular figures.
- **Radii:** `--app-radius-xs` 6px (small controls, badges, focus frames), `--app-radius-sm` 9px (controls), `--app-radius` 12px (tiles, alerts, menus), `--app-radius-lg`
  16px (file cards), `--app-radius-xl` 22px (dialogs, sheets, the offcanvas). Pills (999px) are
  reserved for search, the selection dock and status chips. The Bootstrap radius variables point to these
  tokens; do not write other values.
- **Elevation:** `--app-shadow-sm` and `--app-shadow-md` for surfaces; `--ext-overlay-shadow` for
  dialogs and sheets. Use either a border or a shadow, not both. In the dark theme, overlays sit on
  `--ext-elevated` (`#131d31`) with a 6% white outline, because shadows vanish on navy.

## Surfaces and components

The file manager reads like a mobile app: a calm canvas, tonal controls, and
dialogs that become bottom sheets on phones. Global rules live in
`public/assets/css/ui.css` (all pages). Rules for the file manager shell live in
`public/assets/css/app-experience.css`, which `app.php` loads after its inline
styles.

### Buttons

- **Primary** (`.btn-primary`): one per view or dialog, for the action the user came to do.
- **Tonal** (`.btn-secondary`, `.btn-light`, toolbar `.btn-outline-secondary`, dialog-footer
  outline buttons): a neutral `--ext-tonal-bg` fill with no border. Use it for every secondary action.
- **Outline:** only for side actions that need a coloured hint, such as "Browse files" or "Stop sharing".
- Labels are weight 600. Dialog footers use 44px tall buttons. Every button presses to `scale(.97)`.

### Dialogs

- Bootstrap modals: no header or footer dividers, 22px radius, a navy backdrop at 46% (black at 62% in dark).
- The title row is optional icon tile (36px, tinted primary), title, then a round tonal close button.
- Body padding is 24px (20px on phones). Nested boxes are flattened: cards, `alert-light` and bordered
  blocks inside a dialog become tinted surfaces without borders. Dashed drop zones keep their dashed edge.
- Tables inside dialogs read as key/value lists (muted key column, hairline rows, no zebra).
- SweetAlert2 prompts and confirms follow the same system: left-aligned title and input, Cancel on
  the left and the primary action on the right. Confirms with an icon are centred. Never use SweetAlert for
  more than one input; build a modal instead.
- Avoid full-screen dialogs on phones unless the task needs the whole screen (editor, diff). Prefer the sheet.

### Bottom sheets (phones, below 576px)

- Every non-fullscreen modal and SweetAlert dialog docks to the bottom edge, full width, with 22px top
  corners. Modals have a grab handle; SweetAlert dialogs ask for a decision or an entry, so they close
  only with their buttons and show none. A sheet is at most 94dvh tall; the body scrolls while the footer stays visible.
  The footer respects `env(safe-area-inset-bottom)`.
- **Swipe to dismiss:** `public/assets/js/sheet-gestures.js` lets the header drag the sheet down.
  The sheet closes after 96px, or after a quick flick. The body never starts the gesture, so scrolling
  stays intact.
- Dialogs that protect unsaved work use `data-bs-backdrop="static"`. They show no grab handle and
  ignore the gesture.
- The mobile "More actions" sheet uses the same handle, radius and motion.

### File manager shell

- **Navbar:** translucent tonal icon buttons on the brand gradient, and a pill search that turns
  white on focus. On phones the logo is hidden and the current folder name becomes the title (17px, 700).
- **Toolbar:** tonal buttons, a primary Upload, quiet dividers; 44px targets on phones.
- **Folders** use the brand folder blue `--ext-folder` (`#3b82f6`, `#60a5fa` in dark), the same blue as
  the logo's folder, unless the user gives them a colour label (see "Colour accents").
- **Selection** is a tinted fill (`--ext-selected-bg`) with a blue ring, not a solid blue block, so icons,
  thumbnails and badges stay legible. Tree, list and grid all use it.
- **Grid cards:** 16px radius with a hairline border. Hover lifts with a shadow while the icon rises 2px.
  The card itself never moves, so the pointer never loses its target.
- **Phones:** the "open folder" arrow sits in the card's top-right corner (44px target). "Up one level"
  is a back-style text button above the grid.
- **Edit:** text and code files show an "Edit" action in the context menu (with the `E` shortcut),
  the selection dock, the details pane (as the primary button), the mobile actions sheet and the
  command palette. `isEditable()` in `app.js` decides: a known text extension, the `edit` storage
  capability, the `write` permission and not in the Recycle Bin. Double-clicking common text files
  still opens the editor directly. Binary content is refused by `api/content` with a readable 415 error.

### Colour accents

One categorical palette (`--ext-c-red` … `--ext-c-gray`, tuned separately for dark mode) carries
every accent colour, so folders, file kinds and navigation never invent their own hues.

| Use | Rule |
|---|---|
| Folder labels | Eight colours plus the default brand blue. Users pick one from the context menu, the details pane or the mobile sheet. Labels are stored per user and per browser (`extplorer_folder_colors:<user>` in `localStorage`, like bookmarks). They follow renames, cut/paste and drag-and-drop moves, including subfolders. |
| File kinds | `getIcon()` maps the extension to a kind (`ft-image`, `ft-video`, `ft-audio`, `ft-pdf`, `ft-archive`, `ft-doc`, `ft-sheet`, `ft-slides`, `ft-code`, `ft-text`). Grid files sit on a tinted squircle tile (`color-mix` at 13%, 18% in dark); list rows and the details pane use the same tile at smaller sizes. Folders keep their bare silhouette, so the two read differently at a glance. |
| Navigation chips | Sidebar destinations (shared links, Recycle Bin, help) use a filled 26px squircle with a white glyph, like system settings. |
| Action icons | In the mobile actions sheet, each icon takes the colour of what it does; the button itself stays tonal. |

Colour is never the only signal: folder names, file names and labels always remain. The swatch
picker exposes each colour's name as its accessible label and marks the current one with
`aria-pressed` and a check mark.

## Motion

Motion explains state and continuity. It never makes anyone wait.

| Token | Value | Use |
|---|---|---|
| `--ext-ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Arrivals, sheets, menus |
| `--ext-ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Strokes, loops |
| `--ext-dur-fast` | 140ms | Hover, press, colour changes |
| `--ext-dur` | 220ms | Routine state changes |
| `--ext-dur-slow` | 320ms | Dialog entrance |

| Moment | Motion |
|---|---|
| Dialog opens / closes | Rises 14px from `scale(.97)` in 320ms; exits in 150ms |
| Sheet opens / closes (phones) | Slides up from the bottom edge in 380ms; exits in 200ms; follows the finger while dragged |
| Menu / context menu | Fades in from `scale(.96)` in 170ms, using the independent `scale`/`translate` properties so Popper's `transform` stays untouched |
| Folder loads | Items rise 8px and fade in over 300ms; the stagger is 20ms per item and capped at 220ms |
| Details pane | Slides 16px in from the right |
| Selection dock | Rises from below in 280ms |
| Toast | Drops 10px in, leaves upward |
| Button / close press | `scale(.97)` / `scale(.92)` |

Under `prefers-reduced-motion: reduce`, nothing travels. Dialogs, menus, items
and panes switch to short opacity fades (120 to 160ms), and press scaling is
off. Feedback stays visible.

## Logo

### Anatomy

The mark is a file folder seen from the front:

1. **Back panel** with the tab, light blue (`#93C5FD`, dark theme `#2563EB`).
2. **Sheet**: a paper rotated by -5° that sticks out of the folder. It stands for the files.
3. **Front panel**: blue gradient (`#3B82F6 → #1D4ED8`, dark theme `#60A5FA → #3B82F6`).
4. **The X**: a white stroke (structure) crossed by an orange gradient stroke (action).
   It echoes the X of eXtplorer.

The wordmark is `e` (blue) + `X` (orange) + `tplorer` (ink), followed by a lighter `3`.

### Files

| File | Content | Background | Motion |
|---|---|---|---|
| `public/logo.svg`, `logo-dark.svg` | Large lockup with "File Manager" tagline | light / dark | static |
| `public/logo-compact.svg`, `logo-compact-dark.svg` | Horizontal lockup (200×50) | light / dark | static |
| `public/favicon.svg` | Mark only | any | static |
| `public/logo-animated.svg` | Horizontal lockup | light | intro, plays once |
| `public/logo-animated-dark.svg` | Horizontal lockup | dark (navbar) | intro, plays once |
| `public/logo-mark-animated.svg` | Mark only, soft shadow | light | intro, then a calm idle loop |
| `public/logo-mark-animated-dark.svg` | Mark only, soft shadow | dark | intro, then a calm idle loop |
| `app/Views/partials/brand_logo.php` + `public/assets/css/brand-logo.css` + `public/assets/js/brand-logo.js` | Inline lockup, theme-aware | any | intro + login states |

All animated files and the inline partial are **generated**. Edit
`scripts/build-brand-assets.js`, then run `npm run build:brand`. Never edit the
outputs by hand. `tests/frontend/brand-assets.test.cjs` fails in CI when the
outputs are stale. The static files are hand-maintained. If you change geometry
or colors, update the `PALETTES`/`GEO` constants in the generator to match.

### Where to use which

| Surface | Asset | Why |
|---|---|---|
| App navbar (`app_template.php`) | `logo-animated-dark.svg` as `<img>` | A short greeting on each full page load, then still. Users work here for hours. |
| Login page (desktop side panel, mobile header) | inline partial, `brand_interactive` | The logo responds to the sign-in flow. |
| Website header | `logo-animated.svg` / `-dark.svg` | Same greeting as the app. |
| Website hero, splash, empty "welcome" moments | `logo-mark-animated*.svg` | The idle loop is calm and has long pauses. |
| Admin, share pages, errors, e-mails, favicon, README | static files | Repeated or utility views. Motion would be noise there. E-mail clients and favicons do not animate reliably. |

Do not put more than one animated logo in a view. Never use the looping mark in
dense, operational UI such as toolbars, lists or dialogs.

## Logo motion

### Thesis

**"The folder opens its file."** The folder assembles, a sheet rises out of it,
and the X is drawn stroke by stroke: first the white structure, then the orange
action. The wordmark is wiped in behind it. A single light glint closes the
sequence. Every step uses the logo's own parts. There is no generic fade or bounce.

The motion has to be:

- **Short.** The mark is complete after about 1.0 s and everything is settled by about 2.0 s.
  Nothing waits for the animation, and it never blocks input.
- **Decelerating.** Arrivals use `cubic-bezier(0.16, 1, 0.3, 1)` and strokes use
  `cubic-bezier(0.65, 0, 0.35, 1)`. No elastic or bounce curves.
- **Visible by default.** The resting state is the plain logo. Animations only use
  `fill-mode: both/backwards`, so if CSS animation is unavailable, the static logo shows.

### Intro timeline

Values from `MOTION` in `scripts/build-brand-assets.js` (delay / duration, ms):

| Part | Delay | Duration | What happens |
|---|---|---|---|
| Back panel | 0 | 460 | Fades in and unfolds upward from its bottom edge (`scaleY .55 → 1`) |
| Front panel | 80 | 560 | Rises 9px into place |
| Sheet | 240 | 680 | Slides 18px up out of the folder (clipped, so it never shows below it) |
| X, white stroke | 500 | 300 | Drawn with `stroke-dashoffset` (`pathLength="1"`) |
| X, orange stroke | 680 | 320 | Drawn across the white stroke |
| Wordmark | 380 | 760 | Mask wipe from left to right, with a 6px slide and a fade |
| X pop | 960 | 380 | Scales to 1.12 and back, to mark completion |
| Glint | 1120 | 900 | A soft light band crosses the front panel once |

The **mark** files add an idle loop after the intro. The sheet floats by 1.6px
over 6 s, and a glint crosses the folder once every 7 s. Browsers pause SVG
animations in images that are hidden or off screen.

### Login variant states

The login page renders the inline partial twice: once on the dark side panel
(`brand-logo--on-dark`) and once in the mobile header, which follows the theme.
`brand-logo.js` toggles the states on every logo with `data-brand-interactive`.

| State | Trigger | Motion | Reduced motion |
|---|---|---|---|
| `is-private` | A password field has focus | The sheet tucks 11px into the folder (420ms in, 300ms out). Your files are put away while you type a secret. | The sheet dims to 35% opacity |
| `is-busy` | A form containing a password field is submitted | The X turns continuously until the next page loads | The X pulses its opacity |
| `is-error` | Set server-side when the sign-in failed (`flashdata('error')`) | One short head shake (480ms) after the intro | No shake. The alert carries the message. |

`pageshow` with a back/forward cache restore clears `is-busy`.

### Reduced motion

Every asset contains a `prefers-reduced-motion: reduce` block. It removes all
movement, keeps a 320ms fade-in of the whole logo, and replaces the spatial state
changes with opacity changes (see the table above). Feedback stays legible
without movement.

## Integration

### App (Vue navbar)

```html
<img :src="baseUrl + 'logo-animated-dark.svg'" alt="eXtplorer 3" class="navbar-logo" width="136" height="34">
```

`app_template.php` is precompiled. Run `npm run build:js` after editing it and
commit `public/assets/js/compiled/app-render.js`.

### PHP views (inline, interactive)

```php
<link rel="stylesheet" href="<?= base_url('assets/css/brand-logo.css?v=' . config('App')->version) ?>">
<script src="<?= base_url('assets/js/brand-logo.js?v=' . config('App')->version) ?>" defer></script>
...
<?= view('partials/brand_logo', [
    'brand_id' => 'login-side-logo',          // unique per page: prefixes gradient/mask/clip ids
    'brand_class' => 'brand-logo--on-dark login-logo' . ($failed ? ' is-error' : ''),
    'brand_interactive' => true,              // let brand-logo.js toggle is-private / is-busy
]) ?>
```

- Size the SVG with CSS width (`height: auto`). The viewBox is 200×50.
- Without `brand-logo--on-dark`, colors follow `[data-bs-theme]` through CSS variables (`--bl-*`).
- CSP: everything is external CSS/JS plus SVG presentation attributes. There are no
  `style=` attributes, inline handlers or inline `<style>`. Keep it that way. The CI
  CSP scan covers `app/Views`.
- Pass `brand_id` explicitly every time. CodeIgniter keeps view data between `view()` calls.

### Website (`extplorer3_home`, React/Vite)

Copy the SVG files into the site's assets. They are self-contained: no fonts,
scripts or external references.

```tsx
import logoAnimated from "./assets/logo-animated.svg"
import logoAnimatedDark from "./assets/logo-animated-dark.svg"
import markAnimated from "./assets/logo-mark-animated.svg"

const logoSrc = theme === "dark" ? logoAnimatedDark : logoAnimated
<img src={logoSrc} alt="eXtplorer" className="h-12 w-auto" />          // header: plays once
<img src={markAnimated} alt="" className="h-40 w-auto" />                // hero: intro + idle loop
```

An SVG used as `<img>` replays its intro whenever the image is loaded again. To
replay it on purpose (for example after a theme switch), change the React `key`
or append `?r=<timestamp>`. Keep the decorative background logo static.

### Anywhere else

- GitHub README / Markdown: `<img src="public/logo-animated.svg">` animates on GitHub.
- Do not use the animated files as a favicon, Open Graph image or in e-mails. Use the static files.

## Showcase and verification

`docs/brand/logo-animation.html` shows every variant and lets you toggle the
login states. Serve the repository root (for example `python3 -m http.server`)
and open `/docs/brand/logo-animation.html`.

Before you ship a logo change:

1. `npm run build:brand && npm run test:frontend`
2. Check the intro at several points in time. In devtools, pause and scrub
   `document.getAnimations()`, or the animations of an `<object>`'s `contentDocument`.
   No part may flash before its own entrance.
3. Check the login page on desktop and at 390px wide, in light and dark themes, and with
   reduced motion. Focus the password field, submit, and trigger a failed login.
4. Check the console for CSP violations.
