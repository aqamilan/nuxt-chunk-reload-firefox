# nuxt:chunk-reload cancels a full-page navigation in Firefox

Reproduction for nuxt/nuxt#37510.

`/` has a button that starts a client-side navigation to `/target` and, 50 ms later, a full-page
navigation to `/other` (as if the user pressed F5 or typed a URL while `/target`'s chunk was loading).

- **Expected:** the page ends on `/other`.
- **Firefox:** the page ends on `/target`. Firefox aborts `/target`'s chunk when the full-page navigation
  starts and reports it as a failed dynamic import; `nuxt:chunk-reload` then calls `reloadNuxtApp` with
  `/target`, which replaces the navigation to `/other`.
- **Chrome:** ends on `/other`.

## Run it

```bash
npm install
npm run build
npm run preview
```

Open http://localhost:3004 in Firefox. Once the page has loaded, set DevTools → Network → throttling
to **GPRS** or **Regular 2G** (so `/target`'s chunk is still loading after 50 ms), then click **Go**.

## Automated check (Cypress)

`cypress/e2e/chunk-reload.cy.js` delays every JS chunk by 3 s once the page is ready, instead of throttling.
With the preview server running on port 3100 (`PORT=3100 node .output/server/index.mjs`):

```bash
npx cypress run --config-file cypress.config.cjs --browser firefox   # fails: ends on /target
npx cypress run --config-file cypress.config.cjs --browser chrome    # passes: ends on /other
```

## Suggested fix

`FIX=1 npm run build` turns Nuxt's plugin off (`experimental.emitRouteChunkError: 'manual'`) and enables
`app/plugins/chunk-reload-fixed.client.ts`: the same logic as `nuxt:chunk-reload`, plus no reload while the
page is being left (`beforeunload`). With it, the Cypress check passes in Firefox and Chrome.
