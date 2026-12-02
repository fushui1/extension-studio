# Browser Tools Studio

Product directory, practical guides, pricing, support, policies and review access for independent browser extensions. GitHub Pages serves `docs/` from `main`. The local build requires Node.js and has no package dependencies.

## Add an extension

1. Create a product module and its guides under `content/products/`. Register it in `content/products.mjs`, use a stable URL slug and assign a category from `content/catalog.mjs`.
2. Set `source` to match the sibling extension repository, such as `gridsnap` for `../gridsnap-extension`. The build reads the icon from `public/icon/128.png`, the configured screenshot from `store/media/` and a fictional sample from `tests/fixtures/demo.html` in that repository. The extension directory, guide library, sitemap and metadata update from the same catalog.
3. For products with paid plans, add plan and review copy in `content/billing.mjs`. Put a compiled Free review ZIP in `assets/` using the `reviewArchive` filename. Publish optional store links in `site.config.json` after verifying the actual public listings.
4. Run `node build.mjs`, preview the project subpath with `node preview.mjs`, and commit the source and generated `docs/`. Verify the deployed product page, policies and any downloads using the HTTPS checks in `AGENTS.md`.

The public email supports every product. Keep private browsing, payment, customer and extension source data outside this repository. Review archives contain only the compiled Free distribution. Checkout takes place on the payment provider's hosted page when available.

The product configuration can contain verified Chrome Web Store and Edge Add-ons links after each public listing is available. The support and privacy URLs are independent of store review state.
