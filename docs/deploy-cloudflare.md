# Deploying to Cloudflare Pages

Production domain: `https://esnad-altasheed.com` (apex is canonical).

## Pages project settings

| Setting                | Value                                                                  |
| ---------------------- | ---------------------------------------------------------------------- |
| Build command          | `npm run build`                                                        |
| Output directory       | `dist`                                                                 |
| Node version           | 22 (`NODE_VERSION=22`)                                                 |
| `ESNAD_STAGING`        | **Must not be set** in production. It adds noindex and a blocking robots.txt. |

Before every production deploy: `npm run check` and `npm run check:demo` must pass.

## Root files

`public/` is copied to the root of `dist/`. It holds `_headers` (security headers and cache lifetimes).
`robots.txt` and `sitemap.xml` are generated from `web.url` in `content/site.config.json`.

## www to apex redirect

A `_redirects` file cannot do this: Pages matches on the path only, never the hostname, so a catch-all rule
would also redirect the apex and loop. Set it up in the Cloudflare dashboard instead:

1. Add `esnad-altasheed.com` and `www.esnad-altasheed.com` as custom domains of the Pages project
   (or give `www` a proxied DNS record).
2. Rules > Redirect Rules > Create rule, "Custom filter expression":
   `(http.host eq "www.esnad-altasheed.com")`
3. Action: Dynamic, expression `concat("https://esnad-altasheed.com", http.request.uri.path)`,
   status 301, "Preserve query string" on.

Every page already declares an absolute canonical on the apex, which covers anything the redirect misses.
