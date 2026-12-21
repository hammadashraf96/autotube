<p align="center"><img src="docs/banner.svg" alt="AutoTube: landing page, live stats and policies for my YouTube publishing tool" width="100%"></p>

<p align="center">
  <a href="https://hammadashraf96.github.io/autotube/"><img alt="Live site" src="https://img.shields.io/badge/Live%20site-hammadashraf96.github.io%2Fautotube-f5d90a?style=for-the-badge&logo=github&logoColor=black"></a>
</p>
<p align="center">
  <img alt="Channels" src="https://img.shields.io/badge/channels-3-22d3ee">
  <img alt="Updates" src="https://img.shields.io/badge/updates-automatic-4ade80">
  <img alt="Hosting" src="https://img.shields.io/badge/hosting-GitHub%20Pages-1d3557?logo=github">
  <img alt="No secrets" src="https://img.shields.io/badge/credentials%20in%20repo-none-555">
</p>

**AutoTube** is the private tool I use to publish my own animated explainers and short films to YouTube.
This repository is only its **public face**: the landing page, privacy policy and terms that YouTube's API requires,
plus live channel stats. The production pipeline lives in a separate private repo.

## 📺 The channels

<table>
<tr>
<td align="center" width="33%"><img src="img/logo_minds_sketch.png" width="110" alt="The Minds Sketch logo"><br><b>The Minds Sketch</b><br><sub>Psychology explainers as paper collage</sub></td>
<td align="center" width="33%"><img src="img/logo_coinwise.png" width="110" alt="Coinwise Sketch logo"><br><b>Coinwise Sketch</b><br><sub>Money lessons on an editorial desk</sub></td>
<td align="center" width="33%"><img src="img/logo_tiny_streak.png" width="110" alt="Tiny Streak logo"><br><b>Tiny Streak</b><br><sub>Short films with Pip</sub></td>
</tr>
</table>

## 🎭 Meet the characters

<table>
<tr>
<td align="center" width="25%"><img src="img/nora.jpg" width="160" alt="Nora"><br><b>Nora</b></td>
<td align="center" width="25%"><img src="img/sam.jpg" width="160" alt="Sam"><br><b>Sam</b></td>
<td align="center" width="25%"><img src="img/leo.jpg" width="160" alt="Leo"><br><b>Leo</b></td>
<td align="center" width="25%"><img src="img/pip.jpg" width="160" alt="Pip"><br><b>Pip</b></td>
</tr>
</table>

## 🔁 How the page stays up to date

```mermaid
flowchart LR
    A["🎬 Private pipeline<br/>script → narration → render → QA → upload"] --> B["📊 Collect channel stats<br/>& nightly run status"]
    B --> C["🔐 Secret scan<br/>of the site folder"]
    C --> D["⬆️ Commit 'Site update'<br/>to this repo"]
    D --> E["🌐 GitHub Pages<br/>republishes the site"]
```

Commits titled **"Site update YYYY-MM-DD"** come from that pipeline. It pulls first and never deletes files,
so hand-made changes here (like this README) are safe.

## 📁 What's in here

| File | What it is |
|---|---|
| `index.html` | Landing page: channels, characters, how a video is made, growth, milestones, status |
| `privacy.html` · `terms.html` | Privacy policy and terms of service |
| `stats.json` | Videos, views and subscribers per channel (auto-updated) |
| `status.json` | Whether the nightly run succeeded, last 14 nights (auto-updated) |
| `versions.json` · `evolution.json` · `radar.json` | Version history, style evolution and topic radar shown on the page |
| `img/` | Channel logos, characters and style samples |
| `SECURITY.md` | How to report a security problem privately |

<sub>No credentials, user data or pipeline code are stored in this repository.</sub>

## Site design

The page in `index.html` and `style.css` uses a theme adapted from Paste-up in [Hallmark](https://github.com/Nutlope/hallmark) (MIT) and a token scale after [Astryx](https://github.com/meta/astryx) (MIT). The line drawing is this site's own, drawn on the engine of [Hairline](https://github.com/lucasmarkes/hairline) (MIT, license in `vendor/`); see Drawings below. Fonts are self-hosted (SIL Open Font License).

## Drawings

The line drawings in `vendor/drawings-safety.js` were made for this site. They are not covered by this repository's license: (c) 2026 Hammad Ashraf, all rights reserved. They are drawn on the core of [Hairline](https://github.com/lucasmarkes/hairline) by Lucas Marques, which is MIT licensed (see `vendor/hairline.LICENSE`).
