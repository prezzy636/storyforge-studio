# StoryForge Studio

A free, local-first illustrated storybook editor. This is an early browser-based prototype designed to work on phones and laptops.

## Open the app

Once GitHub Pages is enabled, visit:

https://prezzy636.github.io/storyforge-studio/

## Current prototype features

- Multiple book pages: add, duplicate, and delete pages.
- Add heading, text, illustration, and spacer blocks.
- Edit text, size, and alignment.
- Add image alternative text, decorative-image flags, and captions.
- Reorder content blocks.
- Save a draft in the current browser using local storage.
- Export/import a JSON backup.
- Print pages or save them as PDF.
- Export a basic EPUB 3 package (requires an internet connection to load JSZip).

## Enable the online preview

1. Open this repository on GitHub.
2. Open **Settings**.
3. In the sidebar, choose **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then press **Save**.
6. Wait for GitHub Pages to publish, then open the app link above.

GitHub Pages is available for public repositories on GitHub Free. See the [official GitHub Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Important limitations

This is an early prototype, not a finished publishing product. EPUB export is basic and must be checked with EPUBCheck and Ace by DAISY before distribution. PDF accessibility depends on the browser's print-to-PDF output and is not guaranteed. Project data is stored in the browser on the device; use JSON backups to move work between devices. Images are embedded in the project data and can make backups large.

## Project principles

- Free to use; no paid backend or account required to edit.
- Local-first storage.
- Lightweight interface for phones and desktop browsers.
- Accessibility checks are guidance, not a certification.
