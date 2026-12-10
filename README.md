# VeriDaven Courier Solutions — Website

Static, single-page website for VeriDaven Courier Solutions (Greater Houston medical and commercial courier).
Plain HTML, CSS and JavaScript: no build step, no frameworks and no external fonts or trackers.

## Files

```
index.html               Main page
404.html                 "Page not found" page (GitHub Pages uses it automatically)
site.webmanifest         App/home-screen icon settings
robots.txt               Search engine instructions
assets/css/styles.css    All styling
assets/js/main.js        Menu, scroll effects, quote form
assets/img/logo.svg      Logo
assets/img/favicon.svg   Browser tab icon (plus PNG versions)
assets/img/og-image.png  Preview image shown when the link is shared (1200×630)
```

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `veridaven-website`).
2. Click **Add file → Upload files** and drag in **everything in this folder**, keeping the `assets` folder structure. Commit.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/veridaven-website/`.

### Using your own domain (recommended)

In **Settings → Pages → Custom domain**, enter your domain (for example `www.yourdomain.com`), then add the DNS records GitHub shows you at your domain registrar. Tick **Enforce HTTPS** once it is available.

The `404.html` page uses root-relative links (`/assets/...`), which work on a custom domain or a `username.github.io` repository. If you stay on a `github.io/repo-name/` address, the 404 page will look unstyled; the main site is unaffected.

## After you know your final web address

Search and social previews work best with full URLs. In `index.html`:

- Change `<meta property="og:image" content="assets/img/og-image.png">` to the full URL, e.g. `https://www.yourdomain.com/assets/img/og-image.png`.
- Add `<link rel="canonical" href="https://www.yourdomain.com/">` inside `<head>`.

Then submit the site in [Google Search Console](https://search.google.com/search-console) and create a free [Google Business Profile](https://business.google.com) so you show up in local "courier near me" searches.

## Editing common details

| What | Where |
|---|---|
| Phone number | Search `561-763-6078` and `+15617636078` in `index.html` (also in the JSON-LD block at the top) |
| Email | Search `veridavencourier@gmail.com` in `index.html` and the `EMAIL` line at the top of `assets/js/main.js` |
| Service areas | The `chips` list in the Coverage section, the FAQ, and `areaServed` in the JSON-LD block |
| Colors | Variables at the top of `assets/css/styles.css` |

## How the quote form works

The form does **not** send data to a server. When submitted, it checks the required fields and opens the visitor's email app with the request filled in, addressed to the business email. A **Copy details** button is there for visitors without an email app. This keeps the site free to host and avoids storing any customer data.

If you later want submissions delivered without the visitor's email app, you can connect a form service such as Formspree or Netlify Forms. Choose one that suits the non-sensitive nature of these inquiries, and keep the "no patient information" notice.

## Checked for

- Mobile, tablet and desktop layouts, with a sticky call/quote bar on phones
- Keyboard navigation, skip link, visible focus, screen-reader labels and reduced-motion support
- Search structured data (LocalBusiness) and social sharing tags
- Fast loading: about 60 KB total before images, no third-party requests
