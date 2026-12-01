# X-TOKYO static site

Static HTML site intended for GitHub Pages at <https://www.x-tokyo.net/>.

## Publish

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the repository root whenever a commit is pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The `CNAME` file sets the Pages custom domain to `www.x-tokyo.net`.

## DNS

At the DNS provider for `x-tokyo.net`, create a CNAME record:

| Name | Type | Value |
| --- | --- | --- |
| `www` | CNAME | `barson-4.github.io` |

Remove any conflicting `www` A, AAAA, or CNAME records. Keep the existing VPS configuration available until the Pages deployment and HTTPS certificate are active.
