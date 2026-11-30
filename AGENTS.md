# Public website and publication

The sole production origin is `https://fushui1.github.io`. The project website starts at `/extension-studio/`.

On November 30, 2026 the owner explicitly approved the GitHub-managed `.github.io` hostname to expedite store submission. GitHub owns DNS and TLS for this hostname. The approval exempts the unmanaged `www.fushui1.github.io` alias from the default www normalization rule. Keep reporting the observed alias result. If a custom domain is approved later, apply the full four-entry normalization and TLS checks before using it.

Enforce HTTPS in GitHub Pages. Verify the first response and Location for HTTP, then verify HTTPS 200 and a genuine 404 on an unknown route. Check the project root, a product or privacy path, and encoded query parameters including `%2B` and `%20`. The HTTPS origin must match canonical, sitemap, Open Graph and JSON-LD URLs.

Publish only the static product documentation, reviewer demos, support and privacy pages in `docs/`. Keep checkout, secrets and unrelated source repositories outside the public Pages repository.
