# Deploy

The site is static and hosted on Cloudflare Workers (static assets), connected to the GitHub repo. Every push to `main` deploys automatically.

## Worker settings

- Worker name: `aq-tech` (must match `name` in `wrangler.jsonc`)
- Build command: `pnpm build`
- Deploy command: `npx wrangler deploy`
- Custom domain: `aqtech.com.ar`

`wrangler.jsonc` points the assets at `dist/`. The default HTML handling serves `page.html` at `/page`, so the legal URLs (`/politica-de-privacidad`, etc.) work with no extra config.

## Steps

1. **Build locally from a clean tree.**
   ```sh
   git status          # must be clean
   pnpm install --frozen-lockfile
   pnpm build
   ```
2. **Push to `main`.** Cloudflare builds and deploys. Follow the build in the Cloudflare dashboard under Workers & Pages.
3. **Check the live site.** Open https://aqtech.com.ar in a private window and send a test message through the contact form. Then run `curl -I https://aqtech.com.ar/politica-de-privacidad`: it must return `HTTP 200`, not a redirect or a 404.

## Rollback

In the `aq-tech` Worker, open **Deployments**, pick the last good version and choose **Rollback**.

## Email

`contacto@aqtech.com.ar` uses Cloudflare Email Routing and forwards to Gmail. Replies go out through Gmail "Send mail as". Keep a single SPF record that includes both Cloudflare and Google.

## Rules

- Deploy only committed code. If it is not in git, it does not go to the server.
- Tag each deploy: `git tag deploy-YYYY-MM-DD && git push --tags`.
