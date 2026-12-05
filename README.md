# Simona Prives 

[![Netlify Status](https://api.netlify.com/api/v1/badges/2d5a1590-9aa8-415b-9660-8f12c51b0369/deploy-status)](https://app.netlify.com/projects/simonaprives/deploys)

Minimal blog with [Eleventy](https://11ty.io) and [Sanity](https://www.sanity.io).

This is a monorepo with a pre-configured Sanity Studio (`/studio`) and a very basic setup of Eleventy (`/web`).

- [Quick start](#quick-start)
- [Deploy on Netlify](#deploy-on-netlify)
  - [Studio](#studio)
  - [Web](#web)
- [Deploy on `now`](#deploy-on-now)
- [CORS-settings for the Studio](#cors-settings-for-the-studio)

## Remaining work (prioritized)

Top priority (core UX + stability)
- Fix routing bugs (broken links, 404s, permalinks, pagination paths).
- Migrate all site content (blockers for launch).
- Resolve onPaper content strategy (clear taxonomy, fields, and display rules).
- Fix gallery grids (layout consistency, responsive behavior).

Next priority (performance + accessibility)
- Image optimization (sizes, responsive srcsets, formats).
- Custom fonts (self-host, preload, fallback stacks).
- Accessibility pass (headings, alt text, keyboard nav, color contrast).

Lower priority (nice-to-have)
- Light/dark toggle (only after colors and contrast are final).
- SEO polish (metadata, OG images, sitemap, canonicals).
- Content QA (typos, consistency, missing images).

## Quick start

1. `npm install` in the project root folder on local
2. `npm run sanity-init` to reconfigure the studio with a new or existing project
3. `npm run dev` to start the Studio and 11ty in watch mode
    - Sanity Studio runs on [localhost:3333](http://localhost:3333)
    - 11ty outputs the static files in `_site`
4. `npm run build` to build to production locally

### Run the front-end locally

If you only want to run the Eleventy front-end (no Studio), run:

```bash
cd web
npm install
npm run dev
```

Then open http://localhost:8080 in your browser. Eleventy will watch source files and reload via Browsersync.

## Node version

This project requires Node.js v20.20.2. Sanity Studio rejects 20.19.0 and needs >=20.19.1. A `.nvmrc` file has been added to the repo root to pin the Node version.

Recommended ways to use the correct Node version:

- nvm (Node Version Manager):

```bash
nvm install 20.20.2
nvm use 20.20.2     # reads .nvmrc when run from the project root
nvm alias default 20.20.2
```

- Volta (fast, per-user toolchain):

```bash
curl https://get.volta.sh | bash
volta install node@20.20.2
```

- asdf (if you use it): add `nodejs 20.20.2` to your `tool-versions`.

You can also add an `engines` field to `package.json` to document the requirement:

```json
"engines": {
  "node": "20.20.2"
}
```


## Deploy on Netlify

You can host both the studio and the 11ty blog on [Netlify](https://netlify.com) as two apps. Log in to your Netlify account and add them as two separate apps with the following settings:

### Studio

- **Repository**: `<your repository>`
- **Base directory**: `studio`
- **Build command**: `npm run build && cp ./netlify.toml dist`
- **Publish directory**: `studio/dist`

You have to add [CORS-settings](#cors-settings-for-the-studio) for the studio deployed on Netlify.

### Web

- **Repository**: `<your repository>`
- **Base directory**: `web`
- **Build command**: `npm run build-web`
- **Publish directory**: `web/_site`

## Deploy on `now`

The `now.json` has configuration for deploying both the frontend and the studio on _one_ now deployment. The web frontend can be browsed from the root of your now domain. The Studio can be accessed on `https://<your-domain>.now.sh/studio`.

1. Add a `"basePath": "/studio"` to `sanity.json`:

    ```json
    "project": {
        "name": "sanity-tutorial-blog",
        "basePath": "/studio"
      },
    ```
2. You have to add CORS-settings for the studio deployed on `now`.

## CORS-settings for the Studio

Go to your projects API-settings on [manage.sanity.io](https://manage.sanity.io) => Settings => API => CORS origins => Click "Add" => Add domain for the now deployment + Allow credentials.

or

```text
> cd studio
> sanity cors add https://<your-domain>.now.sh`
```
