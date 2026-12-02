# Aman Gautam's portfolio

Run `npm ci` and `npm run dev` for local development. Run `npm run build` to build the static site into `dist/`. Profile details, Google Play apps and social links live in `src/portfolio.js`. The profile photo and app icons are in `public/images/`.

## Cloudflare Pages

In **Workers & Pages**, create a **Pages** project with **Connect to Git** and select `darkdevil-dev/portfolio`.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | React (Vite) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Leave blank to use the repository root |

Cloudflare Pages reads the Node.js version from `.node-version` and runs its own build on pushes to `main`. The first deploy gives you a `pages.dev` URL.

Once the site works there, add `vipamangautam.com` in the Pages project's **Custom domains** tab. The apex domain needs to be in the same Cloudflare account and use Cloudflare nameservers. Follow the [Cloudflare custom domain guide](https://developers.cloudflare.com/pages/configuration/custom-domains/) when connecting it.

## GitHub Pages

1. Push this source to your GitHub repository's `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**. Run **Deploy portfolio to GitHub Pages** from the **Actions** tab if the first push ran before Pages was enabled.
3. To connect `vipamangautam.com`, enter it in the repository's Pages **Custom domain** setting and point your DNS at GitHub Pages. Follow GitHub's [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for the apex-domain records. Once GitHub verifies DNS and provisions the certificate, enable **Enforce HTTPS**.

Vite generates relative paths that work on the default GitHub Pages project URL and on the custom domain. The Actions workflow builds and publishes `dist/`. The Pages settings and DNS provider control custom domain routing.
