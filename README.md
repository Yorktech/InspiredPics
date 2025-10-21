# Inspired Pics

This repository now hosts a [SvelteKit](https://kit.svelte.dev/) application that prerenders to static HTML for deployment on GitHub Pages.

## Getting started

```bash
npm install
npm run dev
```

The site uses [`@sveltejs/adapter-static`](https://github.com/sveltejs/kit/tree/master/packages/adapter-static) so `npm run dev` serves the prerendered routes locally.

## Checks and builds

```bash
npm run check
npm run build
```

The build command writes the production-ready bundle to the `build/` directory. Static assets such as favicons, the blog, and image downloads live in `static/` and are copied into the build output.

## Deployment

GitHub Actions automatically installs dependencies, runs checks, builds the static bundle, and publishes it to GitHub Pages whenever changes land on the default branch. The workflow also exposes a manual **Run workflow** button so you can redeploy without pushing new commits.

### Manual fallback

If GitHub Actions is unavailable, you can still ship updates manually:

1. Install dependencies and build locally with `npm install` followed by `npm run build`.
2. Copy the contents of the generated `build/` directory into the GitHub Pages publishing branch or folder that GitHub is serving (`gh-pages` or the repository root, depending on your configuration).
3. Commit and push the updated static files to trigger a Pages refresh.

Custom domains continue to be handled through the `CNAME` file stored in `static/` so the value is included automatically in every build.
