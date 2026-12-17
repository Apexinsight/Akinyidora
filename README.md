# VERITIQUE website

Static GitHub Pages website built with HTML, CSS and vanilla JavaScript. No build step or runtime dependency is required. GitHub Pages continues to publish the `main` branch from its root; the redesign is prepared separately on `redesign/premium-veritique`.

## Local preview

Serve the repository root with any static HTTP server, then open its local URL. The JSON-driven article and case-study lists use `fetch`, so opening HTML directly with a `file://` URL will not load those content files.

## Updating published content

- Add approved article pages by copying `insights/article-template.html`, replacing all metadata and placeholder text, and saving as `insights/<slug>.html`.
- Add each article's `title`, `slug`, `excerpt`, `category`, `date` (ISO format), and `readingTime` (for example `5 min read`) to `content/insights.json`.
- Add an approved case-study page by copying `work/case-study-template.html`, replacing the placeholders, and saving as `work/<slug>.html`.
- Add its `title`, `slug`, `excerpt`, optional `category`, and approved `client` label (or omit the client) to `content/case-studies.json`.
- Keep slugs lowercase and hyphen-separated. Add new public article and case-study URLs to `sitemap.xml`. Do not publish unapproved client information or unverified results.

## Contact form

Contact and training enquiries are submitted to FormSubmit's AJAX endpoint for `blessedbenwork@gmail.com`. FormSubmit may require the mailbox owner to complete first-use activation. The page reports acceptance only when the provider returns a successful response; activation and delivery should be verified before launch.

## Pre-launch content

The founder's name, approved portrait and final biography, plus approved case studies and article content, have not been supplied. Clearly marked placeholders remain in the site. Replace or approve them before publishing the redesign.

The homepage team photograph is by Christina @ WOCinTech Chat, from Unsplash: https://unsplash.com/photos/group-of-people-sitting-beside-rectangular-wooden-table-with-laptops-faEfWCdOKIg

## Hosting

Keep GitHub Pages configured for the `main` branch and `/` folder to preserve `https://apexinsight.github.io/Akinyidora/`. Use repository-relative links and paths (including the `../` base for nested pages).
