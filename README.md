# DiskSlice website

The site of [DiskSlice](https://github.com/DiskSlice/diskslice), the free offline disk space analyzer for Windows:
**[diskslice.com](https://diskslice.com)**. A static [Astro](https://astro.build) site, served by nginx.

## Work on it

```
npm ci
npm run dev       # http://localhost:4321
npm run build     # static files in dist/
npm run images    # remakes public/og.png and public/icon-180.png (on Windows: the image uses Segoe UI)
```

## Where things are

- `src/site.ts`: the version, the download link with its SHA-256 and size, the company.
- `src/data/`: features, questions, the changelog (its first entry feeds `/latest.json`, which the app reads once a
  day) and the invented drive used by the home page's charts.
- `src/views/` and `src/pages/`: the pages; `src/components/`: header, footer, sunburst, screenshots.
- `src/styles/global.css`: colours, type and the shared pieces; each page keeps its own layout styles.
- `src/assets/screens/`: screenshots of the real app, light and dark, taken on a demo folder (the build makes AVIF
  and WebP versions in several widths).

## At each release

1. Build and sign the installer (`scripts\package.ps1 -Release` in the app repository) and publish it.
2. In `src/site.ts`: `LATEST_VERSION`, `LATEST_DATE`, `DOWNLOAD`, `INSTALLER_SHA256`, `INSTALLER_SIZE`. The download
   buttons say "Coming soon" until `DOWNLOAD` and `INSTALLER_SHA256` are set.
3. A new entry on top of `src/data/changelog.ts`, and `src/data/features.ts` if the release adds features.
4. Push to `main`.

## Deploy

`deploy/Dockerfile` builds the site and serves it with nginx on port 3000. On every push to `main`,
`.github/workflows/build-and-deploy.yml` pushes `ghcr.io/diskslice/website` and calls the Coolify webhooks in the
`COOLIFY_WEBHOOKS` secret (with `COOLIFY_API_TOKEN` when set).

The site loads nothing from other domains, sets no cookies and keeps no statistics; the Content Security Policy in
`deploy/security-headers.conf` enforces the first. Change both together, and `/privacy/`, if that ever changes.

## License

The code is MIT ([LICENSE](LICENSE)). The DiskSlice name, the logo and the text of the pages belong to
Software Hive S.R.L.
