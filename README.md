# AKU-SISWA 3.0 – laman portfolio / portfolio website

Aspirasi Komuniti Unggul 3.0, Kolej Ibrahim Yaakub, UKM.
Built with Jekyll for GitHub Pages. Text and photos are edited in **Pages CMS** (https://app.pagescms.org).

## How to edit (no coding needed)
1. Log in to Pages CMS with GitHub and open this repository.
2. Pick a section on the left: Tetapan Umum, Projek, Garis Masa, Barisan Kepimpinan, Anugerah, Galeri, Penaja.
3. Fill in both the **BM** and **EN** box for every text.
4. Leave a box empty if the information is not confirmed yet. The site then shows a yellow
   "[Akan dikemas kini / To be updated]" label instead of guessing.
5. Press **Save**. The site rebuilds itself in about a minute.

Rules: only upload original photos you have permission to use. Never add IC numbers or bank details.

## Where things are
| Folder / file | What it holds |
|---|---|
| `_data/*.yml` | All editable content (projects, timeline, team, awards, gallery, sponsors, settings) |
| `_data/i18n.yml` | Fixed words of the site (menu, buttons, form) in BM and EN |
| `_layouts/` | One template per page |
| `_includes/` | Reusable pieces: header, footer, contribution form |
| `assets/css/main.css` | Design. Colours are at the top |
| `assets/js/main.js` | Mobile menu and form sending |
| `.pages.yml` | Pages CMS editor setup |
| `_config.yml` | Site settings, including the Web3Forms access key |

## Preview on a computer (for developers)
```bash
bundle install
bundle exec jekyll serve
```
Then open http://localhost:4000.
