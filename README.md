# Ledger Catalog

This React app is built with Vite and deployed to GitHub Pages by
`.github/workflows/deploy-pages.yml` whenever changes are pushed to `main`.

## GitHub Pages setup

In the repository, open **Settings → Pages** and set **Build and deployment →
Source** to **GitHub Actions**. The workflow installs the locked npm
dependencies, builds the site, and deploys the `dist` directory.

The workflow uses the base path reported by GitHub Pages, so asset URLs work
for project sites, `username.github.io` sites, and repositories configured with
a custom domain. The local build uses the same repository-based path when
`GITHUB_REPOSITORY` is set.

For this repository (`omaryagoub77/movies-`), the expected URL is
<https://omaryagoub77.github.io/movies-/>.

## Hosting limitations

GitHub Pages hosts static files only. The show catalog is fetched in the
browser from TVmaze, while shows added or edited in the app are held only in
browser memory and are not saved to a backend.