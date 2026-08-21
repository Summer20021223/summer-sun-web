# Yuqian Sun — Portfolio

Plain HTML/CSS/JS portfolio framework. Black background, minimal type, large
cinematic media. No build step, no npm, no framework — just static files,
so it's ready for GitHub Pages as-is.

## File structure

```
index.html            Homepage — showreel + work list
about.html             About page
contact.html           Contact page
cosmic-blue.html        Project detail page
bebop-brain.html        Project detail page

css/style.css           All styles
js/main.js              Nav toggle, hover-video swap, lazy video loading, scroll reveal

assets/
  logo/
    logo-placeholder.svg     ← swap for your real logo (SVG or PNG, same filename or update the <img src>)
  showreel/
    showreel.mp4              ← drop your showreel here with this exact filename
    poster.svg                 fallback frame shown until you add showreel.mp4
  about/
    portrait.svg               ← replace with portrait.jpg (update src in about.html)
  projects/
    cosmic-blue/
      cover.svg                homepage cover + hero poster — replace with cover.jpg
      hover.mp4                (add this) homepage hover-preview clip
      hero.mp4                 (add this) project page opening video
      images/                  pair-1, pair-2, wide, large, portrait — case-study stills
      process/                 process-1, ... — process documentation stills
      videos/                  empty — for any extra in-page clips
      README.md                exact filenames this project expects
    bebop-brain/
      (same structure as cosmic-blue)
```

## Replacing placeholders

Every placeholder in the HTML is marked with an HTML comment, e.g.
`<!-- HOMEPAGE PROJECT COVER: replace src with ... -->`. Search each file
for `PLACEHOLDER`-style comments (they're written in plain English) to find
every spot that needs a real asset or a piece of your own copy.

In general:
1. Drop your real file into the matching `assets/` folder.
2. If the placeholder was an `.svg` and your file is `.jpg`/`.mp4`, update
   the one `src`/`poster`/`data-src` reference named in the nearby comment
   to point at your new filename. The layout itself never needs to change.
3. `assets/showreel/showreel.mp4` and each project's `hover.mp4` are
   special-cased: just add the file with that exact name and it's picked
   up automatically, no HTML edit needed.

## Adding a third project

1. Duplicate `cosmic-blue.html` → `your-project.html` and edit its content.
2. Duplicate the `assets/projects/cosmic-blue/` folder → `assets/projects/your-project/`
   and swap in your media.
3. Copy one `<article class="project-card">` block from `index.html`'s
   Work section, update the links/paths/title/year/category.
4. Update the "Next/Previous project" links at the bottom of the project
   pages to include the new one.

## Hosting on GitHub Pages

1. Push this folder to a GitHub repo.
2. In the repo, go to **Settings → Pages**, set the source to the `main`
   branch (root), and save.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

### Connecting a custom domain

1. Add a file named `CNAME` at the project root containing just your domain,
   e.g. `www.yourdomain.com`.
2. At your domain registrar, point a `CNAME` record (for a `www` subdomain)
   or `A` records (for an apex domain, to GitHub's IPs) at GitHub Pages.
3. Re-enter the custom domain in **Settings → Pages** and enable "Enforce HTTPS"
   once it's verified.

Full details: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
