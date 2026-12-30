# Marrowfield Garden Studio: sample business website

A mobile-friendly sample business website. The business is **fictional**, and its contact details, prices, people and projects are invented or placeholders.

**Two things to know first:**

1. **This is not WordPress or PHP.** It is a static HTML, CSS and JavaScript site, assembled by a small Node.js script with no third-party packages. It has no admin area or login.
2. **The contact form is a demo. It sends and stores nothing.** It checks the entries and shows a preview on the same page.

## Pages

Home, About, Services, Projects (concept examples), FAQ, Contact and Privacy notes, plus a "Page not found" page.

## Run it on your computer

- **Just look:** double-click `site/index.html`.
- **Local preview server** (needs [Node.js](https://nodejs.org) 16.7 or later): in this folder, run `node serve.js`, then open the address it prints (<http://127.0.0.1:8080/> by default). For another port, use `node serve.js 3000`. Press Ctrl+C to stop. It is for preview only, not for hosting.
- **After any edit:** run `node build.js`, then refresh the browser.

> **Never edit files in `site/`.** Every build deletes that folder and recreates it. Edit `src/` and `site.config.json` instead.

## Making changes

You need a text editor and Node.js. Save, run `node build.js`, and check the result.

| To change | Edit |
|---|---|
| Business name, logo text, tagline, email, phone, address, hours, service area, year | `site.config.json` |
| Text on a page (including services, prices, FAQ answers) | `src/pages/<page>.html` |
| Header, footer, demo banner | `src/layout.html` |
| Menu order and labels | the `nav` list in `build.js` |
| Colours and fonts | the `:root` block at the top of `src/assets/styles.css` |
| Images | `src/assets/` |

Notes:

- **Renaming the business:** change `businessName`, `shortName` and `brandSubtitle` (the two lines of logo text). Page text also describes a garden studio, the footer and banner say "fictional", and `src/assets/favicon.svg` is the logo.
- `phoneDisplay` is the phone number people see; `phoneLink` is the number dialled when they tap it. Change both.
- `basePath` is the folder the live site sits in. See **GitHub Pages** below.
- Words in double braces, such as `{{email}}`, are filled in from `site.config.json`. A misspelled one stops the build with an error message.
- **Add a page:** copy an existing file in `src/pages/`, keep the `title:` and `description:` comment at the very top, change the content, add the page to the `nav` list in `build.js` if it belongs in the menu, and build.
- **Remove a page:** delete its file, its `nav` entry and any links to it.
- **Colours:** a few shades (button hover, notice background, footer divider) are set further down the stylesheet, and the illustrations have their own colours inside the SVG files.
- **Images:** put the new file in `src/assets/`, update the `src`, `width`, `height` and `alt` text where it is used, and build. Resize and compress photos first.

## GitHub Pages

A project site is served from a subfolder: `https://<user>.github.io/<repository>/`.

1. In `site.config.json`, set `"basePath": "/<repository>/"`, matching the repository name including capitals. For a custom domain or a `<user>.github.io` repository, keep `"/"`.
2. Run `node build.js`, then `node serve.js` to preview under the same subfolder.
3. Replace `docs/` with a fresh copy of `site/`. The build does **not** update `docs/`, so do this after every build. In Git Bash, macOS or Linux: `rm -rf docs && cp -r site docs`. Or delete `docs/` and copy the `site` folder in your file manager, naming the copy `docs`.
4. Commit and push, then in the repository's **Settings > Pages** choose **Deploy from a branch**, branch `main`, folder `/docs`.

This project is currently set to `"/marrowfield-garden-studio/"`.

Only the "Page not found" page depends on `basePath`; other links are relative. The published site would be publicly visible, and the form there is still a demo.

## The contact form

**Now:** JavaScript in `src/assets/main.js` checks the fields and shows what was typed. Nothing leaves the page. Without JavaScript, the submit button stays disabled.

**To make it really work, all of this is needed:**

- A receiver: your own server-side script (for example PHP) or a hosted form service.
- Validation on the server. Browser checks can be bypassed.
- Spam protection, such as a hidden trap field, rate limiting or a challenge service.
- Email delivery through an authenticated mail service, with SPF, DKIM and DMARC set up for the domain.
- Privacy: a privacy notice, consent where the law requires it, a retention period, and clarity on who can read enquiries.
- Passwords and API keys kept on the server, never in the website files.
- Clear success and failure messages, keeping the visitor's text if sending fails.
- A test that messages arrive in the real inbox (check spam folders), plus a way to notice failures.

**Code changes in this project:**

1. `src/layout.html`: the Content-Security-Policy tag says `form-action 'none'`, which makes the browser refuse form submissions. Change it to `'self'`, or to the form service's address.
2. `src/assets/main.js`: the submit handler always calls `event.preventDefault()` and shows a preview. Replace that with real submission (let valid forms post normally, or send with `fetch` and handle errors).
3. `src/pages/contact.html`: add `method="post"` and an `action` address to the form, and replace the demo wording (page description, introduction, heading, warning, button label and result panel).
4. `src/pages/privacy.html`: replace with the real privacy policy.
5. `src/layout.html`: change the footer link "Contact form (demo)".

## Making it manageable for a real client

None of these options is built or tested here.

| Option | What you get | What it involves |
|---|---|---|
| **WordPress** | Pages and images edited in a browser admin area; working form | Turn the layout and styles into a theme, move page text into WordPress, add a form plugin and SMTP mail delivery, arrange PHP hosting, and keep up updates, security and backups |
| **Small PHP handler added to this site** | Working form, little to maintain | PHP hosting, plus the form changes above. **No content editing screen** |
| **Static hosting with a form service or headless CMS** | Working form; a CMS can add browser editing | Connect outside services, and check their terms, costs and data handling. A CMS needs content restructuring and automatic rebuilds |

**Recommendation:** for an easy-to-update site where the client wants to edit content themselves, use **WordPress**, with this sample as the design reference. The PHP handler suits only a client who is happy for a developer to make text changes.

## Before launch

- [ ] Replace all placeholder details, text, prices, team profiles and project examples with approved real content.
- [ ] Use real or properly licensed imagery and a real logo.
- [ ] Make the contact form work and test delivery.
- [ ] Remove the demo banner and "fictional" or "sample" wording (layout, pages and page descriptions).
- [ ] Remove the `noindex` tag in `src/layout.html` so search engines can list the site.
- [ ] Publish a privacy policy that matches the real business, providers and local law.
- [ ] Set up the domain and HTTPS.
- [ ] Configure the host to show `404.html` for missing pages. If the site is in a subfolder, set `basePath` to match (see GitHub Pages above).
- [ ] Carry out an accessibility audit, including keyboard and screen reader use.
- [ ] Test on the main browsers and on real phones and tablets.

## Testing done

Checked on 30 December 2026 in headless Microsoft Edge on Windows, at 320, 375, 768 and 1280 pixels wide:

- Pages load; internal links and assets resolve over the preview server and from disk (the "Page not found" page is meant for a server); no horizontal scrolling.
- Mobile menu, keyboard use, visible focus, automated text contrast check and the no-JavaScript fallback.
- Demo form: errors, preview and reset, with no network requests and nothing kept in browser storage.

Also checked: all pages at those widths with the browser's default text size doubled to 32px (no horizontal overflow); clearing of form errors as fields are corrected; and, from a temporary copy built with `basePath` set to a sample subfolder, links, assets and the "Page not found" page under that subfolder using the local preview server.

**Not tested:** real phones or tablets, touch input, Firefox, Safari, a screen reader, browser zoom, non-text contrast, or real hosting (including GitHub Pages itself). This is not a full accessibility audit.
