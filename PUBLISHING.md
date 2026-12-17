# GitHub Pages launch verification

Date 2026-11-30. GitHub Pages source is `main /docs` with HTTPS enforced.

| Request | Observed result |
| --- | --- |
| HTTP homepage | 301, same path at the HTTPS origin |
| HTTP Tablattice privacy page with `?probe=a%2Bb%20c` | 301, exact path and encoded query in Location |
| HTTP unknown project path with encoded query | 301 preserving path and query |
| HTTPS homepage, three product privacy policies, support and sitemap | 200 |
| HTTPS unknown project path | 404 |
| HTTP `www.fushui1.github.io` homepage, Tablattice privacy page and unknown path | 404 on each request, including the requests with encoded queries |
| HTTPS `www.fushui1.github.io` homepage, Tablattice privacy page and unknown path | TLS hostname validation failed on each request |

The owner approved the GitHub-managed default hostname with the www exception. Canonical, social metadata, structured data and sitemap use only `https://fushui1.github.io/extension-studio/` and its paths. Reviewer demo pages carry noindex.

Verified the Search Console URL-prefix property by serving the Google verification file under `docs/`. Keep that file present on future deployments. The sitemap served at `/extension-studio/sitemap.xml` returns 200 and lists 12 verified canonical URLs. The three demo pages return 200 and carry noindex.

## December 2, 2026 catalog and plan launch

The public catalog and sitemap now define 27 indexable URLs, including six practical guides and product-specific terms and refund policies. The three demo and three review routes carry noindex. The sitemap, canonical URLs and Open Graph URLs matched all 27 indexable pages. Each downloadable Free review package was checked against its built ZIP and read successfully.

On the public site, the HTTP apex host issued one 301 to the same HTTPS path for the project root, GuideRivet terms, FieldStencil review and an unknown route. The latter two preserved `?note=a%2Bb%20c` in Location. Their HTTPS targets returned 200 for known paths and 404 for the unknown route. The same four checks on the HTTP `www` alias returned 404, and all four HTTPS alias requests failed TLS hostname validation. The approved GitHub-managed hostname exception still applies.

## December 7, 2026 payment migration

Waffo Pancake verified the shared support inbox and ownership of `fushui1.github.io`. The GitHub user Pages repository serves the Waffo verification meta tag at the host root and links to this project. This project's footer links directly to the published terms, refund policy and privacy policy. Waffo's website self-check reported no obvious issues after the policies were published.

Verified the host root, project root, terms URL and an unknown project URL over all four host/protocol combinations. The official host's HTTP first hop was 301 for each path. The encoded query `?probe=a%2Bb%20c` was preserved. The HTTPS known pages returned 200 and the unknown path returned 404. The HTTP www alias returned 404 and the HTTPS alias failed TLS hostname validation on all four paths. The approved GitHub-managed hostname exception applies.

Verified all 29 sitemap entries against the live canonical and Open Graph URLs. All six demo and review routes were live with noindex.

## December 8, 2026 payment disclosure

GitHub Pages deployed commit `73006e2`. The product and studio policies cover the optional Waffo Pro checkout, local license storage, payment records and refunds. The official HTTPS homepage and Tablattice privacy route returned 200, and an unknown route returned 404. The matching HTTP requests returned a single 301, retaining the path and encoded `%2B` and `%20` query values. The HTTP `www` alias returned 404 and the HTTPS `www` alias failed hostname validation. The GitHub-managed hostname exception remains in effect.

All 29 published sitemap URLs returned 200 at their canonical HTTPS URLs and matched their Open Graph URLs. The three demo pages and three reviewer routes returned 200 with noindex. The Tablattice product page still served structured data.

## December 17 catalog release checklist

This change expands the library from six to twelve practical guides. The extension sitemap has 35 eligible URLs. The three demos and three review pages stay noindex. Validate docs/catalog.json against the sibling host copy. Preserve the root verification tag, project verification file, support anchors and review downloads. Use the two-repository acceptance procedure in README.md and store the actual deployment evidence outside the public site.
