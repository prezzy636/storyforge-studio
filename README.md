# StoryForge Studio

A free, local-first illustrated book studio combining a layer-based art canvas with a multi-page book layout and publishing workspace. It is an early browser prototype intended to adapt to phone, tablet, and desktop screens.

## Open the app

StoryForge is being prepared as an installable Progressive Web App (PWA). On a supported Android browser, open the published site, use the browser menu, and choose **Install app** or **Add to Home screen**. The service worker caches the application shell for repeat/offline launches. Your book projects remain stored locally on the device; clearing browser site data can remove them, so export JSON backups regularly.



Once GitHub Pages is enabled, visit:

https://prezzy636.github.io/storyforge-studio/

## Current prototype

### Art and layers
- Add editable text, imported images, vector-style shapes, freehand strokes, canvas panels, and simple 2.5D primitives.
- Select and move objects on the page; resize with the corner handle.
- Keep each object on its own layer; reorder, hide, lock, duplicate, and delete layers.
- Adjust position, size, rotation, skew, corner roundness, opacity, blur, fill/tint, and blend mode.
- Edit text, font size, typeface, weight, and alignment.
- Change an image's fit mode or replace it without rebuilding its layout.

### Book layout
- Add, duplicate, delete, and navigate pages.
- Set page names, page dimensions, and page backgrounds.
- Use page thumbnails, zoom controls, safe-area guides, and a preview/print view.
- Add book title, author, language, description, and rights metadata.

### Saving and export
- Autosave locally in the current browser.
- Download and reopen an editable StoryForge JSON project backup.
- Print all pages or save them as a PDF through the browser print dialog.
- Export a basic EPUB 3 starter package (loads JSZip from a CDN, so this step needs an internet connection).

## Enable the online preview

1. Open this repository on GitHub.
2. Open **Settings**.
3. In the sidebar, choose **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then press **Save**.
6. Wait for GitHub Pages to publish, then open the app link above.

GitHub Pages is available for public repositories on GitHub Free. See the [official GitHub Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Important limitations

This is an early prototype, not a replacement for the full brush engine in Krita or the complete image/layout engines in Sloom Studio and LayoutSplat. Freehand drawing is currently a simple stroke tool; the 3D-style objects are editable 2.5D primitives, not a full 3D modelling system. Masks, advanced vector path editing, true 3D meshes, professional color management, print-production bleed controls, and full EPUB layout fidelity are future work.

EPUB export is basic and should be checked with EPUBCheck and Ace by DAISY before distribution. PDF accessibility depends on the browser's print-to-PDF output and is not guaranteed. Project data is stored in the browser on the device; use JSON backups to move work between devices. Embedded images can make backups large. GitHub Pages hosts the app files; the project content remains in the user's browser unless they export a backup.

## Project principles

- Free to use; no paid backend or account required to edit.
- Local-first project data and user-owned backups.
- One shared project for art layers and book pages.
- Responsive layout for portrait and landscape screens, plus desktop browsers.
- Accessibility checks are guidance, not certification.

## Codebase architecture

The prototype is being moved from one large HTML file into a multi-language, modular codebase. The current browser version keeps the same interface and behavior while its files are separated:

- `index.html` — application shell and semantic structure.
- `manifest.webmanifest`, `sw.js`, and `pwa-register.js` — install metadata, offline application-shell caching, and service-worker registration.
- `icons/storyforge.svg` — scalable app icon.
- `backend/` — optional Python FastAPI service prototype for server-side validation; the browser editor does not require it.
- `styles.css` — responsive workspace, panels, canvas, and mobile styling.
- `app.js` — current interactive editor runtime (being migrated incrementally).
- `src/core/*.ts` — typed document model, object geometry, and project validation.
- `package.json` and `tsconfig.json` — development scripts and strict TypeScript configuration.
- `.github/workflows/typecheck.yml` — automatic TypeScript checks on pushes and pull requests.

### Development

Install Node.js, then run:

```bash
npm install
npm run typecheck
```

The existing GitHub Pages version remains a static browser app and does not require a server. The optional Python service is a separate development/deployment component and is not hosted by GitHub Pages. The TypeScript core is the foundation for the next stages: a shared editor engine, richer object tools, safer project imports, and eventually a React + TypeScript interface. The migration is incremental so the current book editor is not discarded or replaced with an unfinished screen.

