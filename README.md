# Yashwant V — Portfolio v2

React, TypeScript, and Vite portfolio on the `portfolio-v2` branch.

## Run locally

```sh
npm ci
npm run typecheck
npm test
npm run build
npm run dev
```

The page uses conceptual CSS project previews. They are not screenshots of professional work. The Ark has no public link because access has not been verified.

For local browser QA, start the Vite server and run `node scripts/browser-check.mjs`. The script requires Chrome and captures 1440, 768, 390, and 320 px screenshots while checking overflow, project cards, the mobile menu, and browser exceptions. Set `CHROME_PATH` if Chrome is installed elsewhere.
