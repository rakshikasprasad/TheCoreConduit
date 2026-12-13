# The Core Conduit website

The company website for The Core Conduit, the tech and growth partner for small businesses and founders.

It's a plain static site (HTML, CSS and JavaScript). There is no build step and nothing to install.

## Files

| File | What it is |
|---|---|
| `index.html` | The website |
| `styles.css` | The design |
| `script.js` | Menu, animations, contact form |
| `images/` | Project screenshots |
| `favicon.svg` | Browser tab icon |
| `og-image.png` | Preview image when the link is shared |
| `404.html` | "Page not found" page |
| `robots.txt`, `sitemap.xml` | For Google |
| `vercel.json` | Vercel settings (caching and security headers) |

## Deploy on Vercel

1. Push this repository to GitHub.
2. On https://vercel.com, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Leave the Build Command and Output Directory empty.
4. Click **Deploy**.

After that, every push to the main branch goes live automatically.

## After the first deploy

If your live address isn't `https://thecoreconduit.vercel.app` (or you add a custom domain),
replace that address in:

- `index.html` (the `canonical`, `og:url` and `og:image` lines)
- `robots.txt`
- `sitemap.xml`

## Preview locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Making changes

When you edit `styles.css` or `script.js`, raise the `?v=` number on their links in
`index.html` (for example `?v=32` to `?v=33`) so visitors' browsers load the new version.
