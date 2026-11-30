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
