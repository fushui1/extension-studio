# Browser Tools Studio

Product directory, practical guides, pricing, support, policies and review access for independent browser extensions. GitHub Pages serves `docs/` from `main`. The local build requires Node.js and has no package dependencies.

## Add an extension

1. Create a product module and its guides under `content/products/`. Register it in `content/products.mjs`, use a stable URL slug and assign a category from `content/catalog.mjs`.
2. Set `source` to match the sibling extension repository, such as `gridsnap` for `../gridsnap-extension`. The build reads the icon from `public/icon/128.png`, the configured screenshot from `store/media/` and a fictional sample from `tests/fixtures/demo.html` in that repository. The extension directory, guide library, sitemap and metadata update from the same catalog.
3. For products with paid plans, add plan and review copy in `content/billing.mjs`. Put a compiled Free review ZIP in `assets/` using the `reviewArchive` filename. Publish optional store links in `site.config.json` after verifying the actual public listings.
4. Run `node build.mjs`, preview the project subpath with `node preview.mjs`, and commit the source and generated `docs/`. Verify the deployed product page, policies and any downloads using the HTTPS checks in `AGENTS.md`.

The public email supports every product. Keep private browsing, payment, customer and extension source data outside this repository. Review archives contain only the compiled Free distribution. Checkout takes place on the payment provider's hosted page when available.

The product configuration can contain verified Chrome Web Store and Edge Add-ons links after each public listing is available. The support and privacy URLs are independent of store review state.

## Unified catalog and guide quality

The [Fushui directory](https://fushui1.github.io/) lists the extensions beside iPhone and Mac utilities. The sibling fushui1.github.io repository owns the cross-platform index, search, robots, combined sitemap and the stable public URL inventory. Keep the project root and all previous paths, including /support/#product-id, sample pages, Google verification, payment verification, review packages and legal links. No changes to store submissions are needed when adding guides.

Write a task-specific search title, concise purpose, product screenshot with meaningful alt text, realistic free limits, permissions, deletion instructions, sample data, recovery advice and verified store links. Use four practical guides per product as the current standard. Give each a permanent slug, explicit publication date, concrete sample values, steps, a checkable result and a remedy for failure. The final guide is featured in the host catalog. Test examples against the actual demo in docs. Keep demos and reviews noindex. Do not replace approved terms or fabricate store availability.

After node build.mjs, inspect generated screenshots and fixtures and confirm the public ZIPs are unchanged unless a new distribution was explicitly approved. Copy docs/catalog.json to ../fushui1.github.io/content/extensions.json. In that directory run python3 tools/build.py, python3 tools/check.py, node tools/layout.cjs with an external evidence directory, and python3 tools/check.py --lock. Follow the host README for the four-entry checks before and after publication, both build SHAs, sitemap validation and live file checks. Commit the public source and output in the owning repositories. Keep internal sources in their private workspaces.

For each product keep the original `shot` URL and set `preview` to an approved image from `store/media/screenshots/`. Write `previewAlt`, a short `free` limit and a `demoLabel` for the sample page. The setup guide uses `example` for a public CSV or Markdown file and its inline preview. Check the file against the demo and the current extension controls. Keep filenames stable and use fictional records only.

## Free web tools

Products and their two web tools share six language routes. English keeps its original address. Other editions append `zh-hans/`, `ja/`, `de/`, `es/` or `pt-br/`. Keep reciprocal alternate links, an English x-default and one canonical per page. The language switch uses ordinary links. It does not copy user data between pages.

Edit shared labels in `content/languages.mjs`, product walkthroughs in `content/editions.mjs` and tool examples in `content/tools.mjs`, `content/markets.mjs`, `content/practice.mjs` or `content/redact.mjs`. The host consumes the public catalog. Keep the product and task slugs stable.

The same functions in `assets/workbench.mjs` compute an initial text example during the build and update it in the browser. The image editor in `assets/redact.mjs` uses a local canvas and exports the painted pixels as PNG. Keep user input out of network requests, analytics, storage and URLs.

After building, run `node --test tests/workbench.test.mjs`. Check a language change, an invalid input, download contents, reset, product and both store links. For images, verify an exported PNG at full size, including opaque coverage, the area outside the selection and undo. Keep instructions visible with scripting disabled.
