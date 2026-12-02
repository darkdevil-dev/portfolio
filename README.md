# Aman Gautam's portfolio

Run `npm ci` and `npm run dev` for local development. Run `npm run build` to build the static site into `dist/`. Profile details, Google Play apps and social links live in `src/portfolio.js`. The profile photo and app icons are in `public/images/`.

## GitHub Pages

1. Push this source to your GitHub repository's `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**. Run **Deploy portfolio to GitHub Pages** from the **Actions** tab if the first push ran before Pages was enabled.
3. To connect `vipamangautam.com`, enter it in the repository's Pages **Custom domain** setting and point your DNS at GitHub Pages. Follow GitHub's [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for the apex-domain records. Once GitHub verifies DNS and provisions the certificate, enable **Enforce HTTPS**.

Vite generates relative paths that work on the default GitHub Pages project URL and on the custom domain. The Actions workflow builds and publishes `dist/`. The Pages settings and DNS provider control custom domain routing.
