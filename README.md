# AKU-SISWA – laman portfolio / portfolio website

Aspirasi Komuniti Unggul (AKU-SISWA), Kolej Ibrahim Yaakub, UKM.
Built with Jekyll for GitHub Pages. Text and photos are edited in **Pages CMS** (https://app.pagescms.org).

## Set up the editor account (owner does this once)
1. Go to https://app.pagescms.org and **Sign in with GitHub** (the account that owns this repository).
2. Allow / install the **Pages CMS GitHub App** on the repository `aku-siswa`.
3. Open the repository in Pages CMS. Choose the branch to edit (`main` once the site is approved).
4. Open **Collaborators**, type the editor's e-mail and press **Invite**.
5. The editor gets an e-mail. No GitHub account is needed.

To remove an editor later: Collaborators → remove their e-mail.

## How to edit (no coding needed)
1. Go to https://app.pagescms.org, choose **Sign in with email**, enter your e-mail and click the link you receive. Open the repository.
2. Pick a section on the left: Tetapan Umum, Sumbangan, Projek, Garis Masa, Barisan Kepimpinan, Anugerah, Galeri, Penaja.
3. Fill in both the **BM** and **EN** box for every text.
4. Leave a box empty if the information is not confirmed yet. The site then shows a yellow
   "[Akan dikemas kini / To be updated]" label instead of guessing.
5. Press **Save**. The site rebuilds itself in about a minute.

Photos: click a photo box, upload the picture (it is saved in `assets/img/uploads/`). Use JPG/WebP under about 1 MB if possible.

Contribution form: it is a Google Form. Paste its link in **Sumbangan → Pautan Google Form (BM)** and **(EN)** (the same link is fine). Answers appear in the form's **Responses** tab in Google Forms / Google Sheets.

Rules: only upload original photos you have permission to use. Never add IC numbers or bank details.

## Where things are
| Folder / file | What it holds |
|---|---|
| `_data/*.yml` | All editable content (projects, timeline, team, awards, gallery, sponsors, settings) |
| `_data/i18n.yml` | Fixed words of the site (menu, buttons, form) in BM and EN |
| `_layouts/` | One template per page |
| `_includes/` | Reusable pieces: header, footer, contribution form |
| `assets/css/main.css` | Design. Colours are at the top |
| `assets/js/main.js` | Mobile menu, animations, contribution pop-up |
| `.pages.yml` | Pages CMS editor setup |
| `_config.yml` | Site settings (web address) |

## Preview on a computer (for developers)
```bash
bundle install
bundle exec jekyll serve
```
Then open http://localhost:4000.
