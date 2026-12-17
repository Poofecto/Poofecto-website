# PooFecto! website — your content editor

This site uses **Pages CMS**, the same GitHub-connected editor that was configured for your carousel.

1. Open https://pagescms.org and select the PooFecto website repository with your GitHub account. (If you already configured it, simply open your existing site in Pages CMS.)
2. **Website — ALL Text, Pricing, Services & FAQ**: edit headings, description text, pricing amounts, service cards and photos, FAQ, and calls to action.
3. **Homepage Carousel — Photos, Badges & Captions**: upload photos, reorder, hide/show, or add slides. The hero carousel now **actually plays** on the homepage (next/previous/pause included).
4. **Paw-sitivity**: manage posts in the existing collection.
5. Save changes. Pages CMS commits updates to GitHub. GitHub Pages then deploys your edits.

Do not use the older `/admin/` Decap setup unless you separately configure its GitHub OAuth helper; `.pages.yml` is the working structure for Pages CMS.

### Important
- Keep `CNAME`, `assets`, and `content` folders when publishing.
- Page content is loaded from `content/site.json`. The design remains in `index.html` and `revamp.css`.
- Carousel images come from `content/carousel.json`. This JSON must be served over HTTPS/HTTP; test via GitHub Pages or a local web server, **not by opening the HTML as a file**.
- The quote form still posts to FormSubmit at poofecto@gmail.com. Verify activation and actual email delivery before advertising.
- No testimonials, reviews, licenses, insurance, or operating history are invented in this redesign.
- The site is designed to be edited without code for most *content* changes. Completely new page layouts or interactive features still require development.

## Customizing words on EACH carousel photo
1. Publish these new website files to GitHub. (The preview ZIP is not the live CMS.)
2. In https://pagescms.org, select your PooFecto website repository.
3. Open **Homepage Carousel — Photos, Badges & Captions**.
4. Expand a slide such as **Golden Retriever**.
5. Edit **Lime badge above photo**, **White card — headline on this photo**, and **White card — subtitle on this photo**.
6. Add, remove, hide, or reorder photos as before, then Save.
7. The published website loads the current per-slide text from `content/carousel.json`.

You can leave a badge or card field blank to hide its corresponding element (empty heading and subtitle hides the white card). The local file preview uses bundled sample data; live CMS updates appear on the hosted website.


## Hero section: completely editable in Pages CMS
Under **Website — ALL Text, Pricing, Services & FAQ > Website Text, CTAs & Pricing**, you can edit:

- Announcement banner text; eyebrow; hero headline; introductory paragraph.
- Starting weekly price and additional-dog price (the pricing table/calculator update from these values).
- Offer label; primary/secondary button text and destination; optionally hide the second button or the offer.
- The two benefit labels below the buttons, each with its own show/hide switch.
- Service area and other website content.

Under **Homepage Carousel — Photos, Badges & Captions**, manage each photo, photo order, visibility, lime badge, white-card headline and subtitle independently. The carousel still autoplays, and has no visible arrows, pause button, or counter.

Button destinations can be on-page sections such as `#quote` or `#pricing`, site-relative URLs such as `/privacy.html`, or secure external `https://...` links.

**Preview behavior:** When opened from disk, the bundled defaults are shown. Published Pages CMS edits load from `content/site.json` and `content/carousel.json` on the live website. No GitHub changes are made until you upload/publish this version.
