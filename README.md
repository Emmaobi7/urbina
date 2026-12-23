# urbina

An independent website concept for Urbina Enterprises Inc. The regular website includes an optional walkable Three.js gallery. Quote requests open a draft in the visitor’s email app. There is no message delivery server.

## Local development

Use Node.js 22 and npm.

```sh
npm ci --include=dev
npm run dev
```

## Verify the static site

```sh
npm run build
npm test
npm run preview
```

The build pre-renders the page and publishes all assets under `dist/`. Tests inspect that output. Navigation uses fragment links, so no server-side router or catch-all rewrite is needed.

## Deploy with Render

1. In the [Render dashboard](https://dashboard.render.com/), select **New → Blueprint**.
2. Connect the GitHub repository `Emmaobi7/urbina`, choose `main` and use the root [render.yaml](render.yaml).
3. Review the static site and apply the Blueprint. Render installs locked dependencies, builds, tests and publishes `dist/`.
4. Open the assigned URL and verify the tour, the mobile menu and the quote draft.

No environment secrets are needed. Leave `SITE_URL` unset for the demo. It uses noindex, which does not restrict public access. For an approved public launch, set `SITE_URL` to the HTTPS origin in Render and rebuild to generate the canonical URL, absolute sharing image and sitemap.

Before moving the existing domain, preserve the live booking, shop and cart routes. See [release notes](RELEASE.md) for migration details and the alternative Netlify configuration.
