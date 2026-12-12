# Jb Oyanib – Portfolio

Static portfolio site served by GitHub Pages from the root of the `main` branch:
https://jbpalmera.github.io/dev-jb-portfolio.github.io/

Plain HTML, CSS and a small script in the browser. A short Node script builds the
pages from content files, so there are no dependencies to install.

## Commands

```bash
npm run build   # writes index.html, projects/*/index.html, 404.html and sitemap.xml
npm run dev     # http://localhost:5300/dev-jb-portfolio.github.io/ (same sub-path as GitHub Pages)
```

Node 18 or newer. Run the build after every change in `src/`, then commit the
generated HTML together with the source. GitHub Pages needs no extra settings.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/site.mjs` | Name, contact details, services, about, stack, experience |
| `src/projects.mjs` | Projects, case study text, screenshots and their labels |
| `src/components.mjs` | Page shell, images, links, technology logos |
| `src/home.mjs`, `src/project.mjs` | Home page and case study templates |
| `assets/css/main.css` | Styles. Colors and type sizes are tokens at the top |
| `assets/js/main.js` | Menu, gallery, copy email button |
| `assets/projects/` | Screenshots, one folder per project |
| `assets/profile/`, `assets/resume/` | Portrait and resume PDF. Replace the PDF under the same name to update it |

Do not edit `index.html` or anything in `projects/` by hand. The build overwrites them.

## Adding a project

1. Create `assets/projects/<folder>/` and add each screenshot as WebP:
   `name.webp` (1600px wide), `name-800.webp` and `name-320.webp`.
   Portrait (mobile) screenshots only need `name.webp` (780px) and `name-320.webp`.
2. Add an entry to `src/projects.mjs`. The order of the list is the order on the page. `summary` is the one line on the home page card and `cover` is its image.
3. Optional: add `assets/share/<slug>.jpg` (1200 x 630) as the link preview image.
   Without it, the project uses `assets/og-image.jpg`.
4. Run `npm run build`.

Use sample data or blur names before capturing internal screens.

## Design tokens

| Token | Value | Used for |
| --- | --- | --- |
| `--black` | `#020403` | Footer, full-screen viewer |
| `--ink` | `#141413` | Page background |
| `--teal` | `#1A2324` | Alternate sections, image frames |
| `--rust` | `#5F2E1B` | Primary buttons, selection |
| `--accent-text` | `#D9A287` | Rust tint that stays readable as text on dark |
| `--text`, `--text-muted` | `#E9EBE9`, `#A9B2B0` | Main and secondary text |
| `--line`, `--line-strong` | `#313B3C`, `#566263` | Dividers, control borders |

Typeface: Schibsted Grotesk (SIL Open Font License), hosted in `assets/fonts/`.
