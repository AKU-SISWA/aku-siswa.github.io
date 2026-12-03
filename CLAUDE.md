# AKU-SISWA portfolio website

## Goal
A free portfolio website for Aspirasi Komuniti Unggul (AKU-SISWA), Kolej Ibrahim Yaakub, UKM.
Site name is "AKU-SISWA" without a number: the programme runs in series (Siri 1, 2, 3, ...), so refer to a series as "Siri N".
I build the foundation. A non-coder will add text and photos later.

## Stack
- Jekyll, hosted on GitHub Pages (public repository)
- Pages CMS for the editor login (`.pages.yml`)
- Google Form for contributions, shown inside the Sumbang pop-up (changed from Web3Forms at the owner's request). Answers go to the owner's Google Sheet / e-mail alerts.

## Languages
Bahasa Melayu (default) and English, with a language switch. Every editable field has both.

## Pages
1. Utama / Home: logo, name, slogan "Mahasiswa Tanam Harapan, Masyarakat Tuai Perubahan", short intro, Sumbang button
2. Tentang Kami / About: social and economic focus, Kg. Senangkar and Kg. Abu (Cameron Highlands), leadership team
3. Projek / Projects: Solar Street Lamp, Taman AKU-SISWA, Bengkel Asli Preneur, Projek Impian Komuniti
4. Garis Masa / Timeline: Siri 1, 2, 3, and the Siri 3 phases:
   - Perancangan: 19 Aug - 31 Oct 2026
   - Pendanaan: 1 Nov 2026 - 28 Feb 2027
   - Pra-pelaksanaan: 1 - 31 Mar 2027
   - Pelaksanaan: 20 - 24 Apr 2027
5. Pencapaian / Achievements: awards, gallery, sponsor logos
6. Sumbangan / Contribute: target amount only (no budget breakdown), sponsor benefits, and a "Sumbang" button that opens the contribution form

## Contribution form
- The "Sumbang" buttons (Home and Contribute) open a pop-up that shows the Google Form, with a "open in new tab" fallback link
- Form links: `google_form_ms` / `google_form_en` in `_data/contribute.yml` (the "Sumbangan" section in Pages CMS, which also holds target amount, benefits and steps); empty = "form opens soon" notice
- The owner builds the Google Form with: full name (required), organisation (optional), phone (required), e-mail (required), contribution type: money, goods, volunteer (required), amount or details (required), message (optional), and a required consent question
- Never ask for IC numbers or bank details; no payment is taken on the site
7. Hubungi / Contact

## Editable in Pages CMS
Projects, timeline entries, team members, gallery photos, awards, sponsors, target amount.

## Design
Blue theme matching the program slides. Mobile first.

## Content source
`RINGKASAN_EKSEKUTIF_3.pdf`, which I attach in the session. Never commit it to the repository (it has details not meant for the site).

## Rules
- Do not invent facts, figures or photos. Use a clear placeholder for anything missing.
- Target amount stays a placeholder until I confirm it.
- Siri 3 care pack number stays a placeholder until I confirm it.
- Siri 3 is planned, not yet done. Word it that way.
- No bank account details or tax exemption claim until I confirm approval.
- Explain each step simply; I know only basic coding and want to learn.
- I work in the cloud. Work on a branch, show me screenshots of the pages, and do not merge into main or turn on GitHub Pages until I approve.

## Waiting from me
Original photos (with permission), sponsor logos, Google Form link.
