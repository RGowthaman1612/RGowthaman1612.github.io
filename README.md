# Gowthaman R — Portfolio

A responsive React + Vite portfolio recreated from the supplied reference recording and updated using the latest screenshots/video.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Included

- Dark, minimal design with neon-green accents; no image assets.
- Responsive sticky navigation and mobile menu.
- Smooth section navigation and scroll-triggered reveals.
- Initial percentage loader inspired by the reference recording.
- Section counters and title/description reveals that replay on scroll.
- Asymmetric About capability cards matching the supplied desktop layout.
- Separate, left-aligned experience cards for both roles.
- Interactive AI workflow tabs, defaulting to the agent tool-calling flow.
- Animated dots travelling along the workflow connections.
- Responsive vertical flow on narrow screens.
- Interactive engineering console and contact links.
- Reduced-motion accessibility support.

## Before publishing

Review the experience bullets, project descriptions, metrics, contact details, and social links in `src/main.jsx`. Replace any wording or figures that do not exactly reflect your work.

## GitHub Pages deployment

The included workflow builds the site and deploys `dist` whenever `main` is updated. In the repository settings, open **Pages** and select **GitHub Actions** as the source. The default Vite base path serves the site at the root of `rgowthaman1612.github.io`.

You can also start the deployment manually from the Actions tab.
