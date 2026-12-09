# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an academic personal website for Zehao Wang (Ph.D. candidate @ Duke University) built with Jekyll and the AcademicPages template (forked from Minimal Mistakes theme). The site is automatically deployed via GitHub Pages at https://ren365.github.io.

## Build Commands

```bash
# Install Ruby dependencies
bundle install

# Start local preview with live reload (localhost:4000).
# Uses Gemfile.local (github-pages 212), because this machine has Ruby 2.7 and Gemfile.lock needs Ruby >= 3.2.
./scripts/serve.sh          # or VSCode task "Preview site"

# Alternative: use dev config (disables analytics, uses localhost URL)
bundle exec jekyll serve --config _config.yml,_config.dev.yml

# Build for production
bundle exec jekyll build

# Minify JavaScript (requires npm install first)
npm run build:js
```

**Note**: After editing `_config.yml`, you must restart the Jekyll server for changes to take effect.

## Architecture

### Content Collections
Jekyll collections organize different content types, each in their own directory:
- `_publications/` - Academic papers
- `_talks/` - Presentations and conferences
- `_teaching/` - Teaching experience
- `_portfolio/` - Project showcases
- `_posts/` - Blog posts (date-named: `YYYY-MM-DD-title.md`)
- `_pages/` - Main site pages (about, publications, research, etc.)

Each content file uses YAML front matter for metadata (layout, title, date, permalink, etc.).

### Layout Hierarchy
`compress.html` → `default.html` → `single.html` / `talk.html` / `archive.html`

### Key Directories
- `_includes/` - Reusable template fragments (author-profile, navigation, footer)
- `_layouts/` - Page layout templates
- `_sass/` - SCSS stylesheets (modular: `_variables.scss` for colors/typography)
- `_data/` - Site data files (`navigation.yml` for menu structure)
- `assets/` - Compiled CSS, JS, and fonts
- `images/` - Site images and profile photos
- `files/` - Downloadable files (PDFs, documents)

### Custom Theme Layer
- `_sass/_custom.scss` - site-specific styles (hero, cards, timeline, research topics, publication list), imported last in `assets/css/main.scss`. Classes are prefixed `zw-`.
- `assets/js/custom.js` - scroll reveal, count-up stats, rotating hero keywords, news toggle, publication filters (first-author / journal / award detection from entry text).
- `images/research/*.svg` - animated research illustrations.
- `hide_title: true` in front matter hides the page title in `single.html` (used on the About page).
- The publication counts on `publications.md` (journal/conference/patent tiles) and the honors list on `about.md` are hard-coded; update them when adding papers or awards. The owner wants the About page top kept simple (no award tiles above the bio, a plain sidebar photo without gradient ring/glow). The owner prefers highlighting international awards (with top-% figures) over citation metrics. Keep minor honors (TA award, travel grants), internships/experience, and the advisor's name off the site. Don't claim an ECOC'24 best paper: no such award exists for this author (checked Dec 2026). ECOC'23 Tu.B.5.2 (Mano et al., co-author) is shown as "Best Paper", matching NTT/COSMOS announcements, without a top-% figure.
- `files/Curriculum_vitae___Zehao_Wang___Academic.pdf` is the source of truth for awards, equal-contribution marks (<sup>∗</sup>), patents, and experience.

### Content Generation Tools
The `markdown_generator/` directory contains Python scripts (`.py`) and Jupyter notebooks (`.ipynb`) to convert TSV data into markdown files:
- `publications.py` / `publications.ipynb` - Convert `publications.tsv` to markdown files
- `talks.py` / `talks.ipynb` - Convert `talks.tsv` to markdown files
- `pubsFromBib.py` / `PubsFromBib.ipynb` - Import publications from BibTeX format

## Configuration

Main configuration is in `_config.yml`:
- Site metadata and author info
- Collection definitions and default layouts
- Markdown processing (Kramdown with GFM)
- Jekyll plugins (paginate, sitemap, gist, feed, redirect_from)

Development overrides are in `_config.dev.yml` (disables analytics, uses localhost URL).

## Navigation

Edit `_data/navigation.yml` to modify the main site menu.

## Syncing with the Remote Server (always)

The live site is built by GitHub Pages from the `master` branch of `origin` (https://github.com/ren365/ren365.github.io). Local changes are not visible on the website until they are pushed.

After every completed change to the site (including edits to this CLAUDE.md):

1. Stage only the files you changed (never `.claude/settings.local.json`, `tmpclaude-*`, or other local or secret files).
2. Commit with a short, descriptive message (not placeholders like "failure").
3. `git pull --rebase origin master` to pick up remote changes.
4. `git push origin master`.
5. Report the commit hash to the user and note that GitHub Pages usually rebuilds within a few minutes.

If a push fails (auth, conflict, rejected), stop and report the error. Don't force-push.
