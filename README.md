# X-TOKYO static site

Static HTML site intended for GitHub Pages at <https://www.x-tokyo.net/>.

## Publish

The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the repository root whenever a commit is pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The `CNAME` file sets the Pages custom domain to `www.x-tokyo.net`.

## Licenses and third-party notices

This repository does not currently grant a license to reuse the original site source or the X-TOKYO logo files in `images/`. Contact the rights holder for permission before reusing them.

| Asset or dependency | License / source | Notes |
| --- | --- | --- |
| Hero background photo (`photo-1514525253161-7a46d19cd819`) | [Unsplash License](https://unsplash.com/license) · [image source](https://images.unsplash.com/photo-1514525253161-7a46d19cd819) | Attribution is not required by the Unsplash License. The photographer's name was not recorded in this repository. Unsplash's license restrictions still apply. |
| Firebase JavaScript SDK 13.4.0 | [Apache License 2.0](https://github.com/firebase/firebase-js-sdk/blob/main/LICENSE) | Loaded from Google's `gstatic.com` CDN by `games/jagerbomb-firebase.js`; the SDK is not vendored in this repository. The SDK license file also identifies protobuf components under BSD-3-Clause. |

The Firebase SDK and Unsplash photo remain subject to their respective upstream license terms. For redistributed copies of third-party software, include the applicable upstream license and notices.

## DNS

At the DNS provider for `x-tokyo.net`, create a CNAME record:

| Name | Type | Value |
| --- | --- | --- |
| `www` | CNAME | `barson-4.github.io` |

Remove any conflicting `www` A, AAAA, or CNAME records. Keep the existing VPS configuration available until the Pages deployment and HTTPS certificate are active.
