# Zehao Wang · Personal Website

Source code for **[ren365.github.io](https://ren365.github.io)**, the academic homepage of Zehao Wang (Ph.D. candidate, Duke ECE).

Built with [Jekyll](https://jekyllrb.com/) on the [AcademicPages](https://academicpages.github.io/) template. GitHub Pages rebuilds the site automatically on every push to `master`.

## Where things live

| What you want to change | File |
| --- | --- |
| Home / About page | `_pages/about.md` |
| Research page | `_pages/research.md` |
| Publications list | `_pages/publications.md` |
| Menu links | `_data/navigation.yml` |
| Name, bio, sidebar links | `_config.yml` |
| Custom styles | `_sass/_custom.scss` |
| Custom scripts (animations, publication filter) | `assets/js/custom.js` |
| Research illustrations | `images/research/` |
| PDFs and other downloads | `files/` |

## Run locally

```bash
./scripts/serve.sh
```

Then open <http://localhost:4000>. The page reloads on its own when you save a file.

In VSCode you can also run **Terminal → Run Task → Preview site**. The preview opens inside VSCode.

## Publish

```bash
git add <files>
git commit -m "Describe the change"
git push origin master
```

The live site updates a few minutes after the push.

## License

The theme is MIT-licensed. See [LICENSE](LICENSE).
