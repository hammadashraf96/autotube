<p align="center"><a href="https://hammadashraf96.github.io/autotube/"><img src="docs/banner.svg" alt="AutoTube, spelled in glass pipes" width="100%"></a></p>

**AutoTube** is the private tool I use to make animated explainers and short films and publish them to my own YouTube channels.
This repository is only its public website: what the tool does, how the channels are doing, and the privacy policy and terms that YouTube asks for.
The tool itself lives in a separate, private repository.

**The site:** [hammadashraf96.github.io/autotube](https://hammadashraf96.github.io/autotube/)

## The idea

A tube post. Every video is a capsule that travels through glass pipes, from an idea to one of four channels. On
[How it works](https://hammadashraf96.github.io/autotube/how.html) you can send one through yourself and say yes or no at the three valves where the work stops for approval.

| Page | What is on it |
|---|---|
| `index.html` | The name in pipes, and the four channels |
| `channels.html` | The Minds Sketch, Coinwise Sketch, Tiny Streak and Outlasted It |
| `how.html` | The path of a video, to try |
| `growth.html` | Then and now, every public video, milestones |
| `status.html` | Which nights a video went out |
| `radar.html` | My channels next to the ones I watch |
| `security.html` | How the channels are kept apart and the sign-ins safe |
| `versions.html` | Every release |
| `privacy.html`, `terms.html` | The two policies. Google knows them by these addresses, so they stay where they are |

## Changing it

Words and page layout are in `tools/pages.py`, the look is in `style.css`, and each page has its own small script. After a change:

```
python3 tools/pages.py
```

That writes all pages again. There is nothing to install and nothing to build.

`tubes.js` draws the pipes, the brass and the capsules, and spells the name; `site.js` holds what several pages share.

The numbers come from `stats.json`, `status.json`, `evolution.json`, `radar.json` and `versions.json`. The private tool writes those
and sends them here in commits called "Site update". It sends data and photos only, never pages.

## Credits and license

The design, the drawings and the scripts are my own work, made for this site. The characters and film stills are from my channels.
The fonts are Sofia Sans and Sofia Sans Extra Condensed by the Sofia Sans Project Authors, under the SIL Open Font License (`fonts/OFL-sofia-sans.txt`).

This website's design, drawings and code: free for a person or freelancer (paid work included), a company of 3 people or fewer, and a nonprofit. A company of 4 or more needs a license: $25 a month for each person who uses it, no minimum. [Write to buy one](https://hammadashraf96.github.io/#contact). The AutoTube program is private and not offered, and the characters and stills may not be reused. The full terms are in [LICENSE](LICENSE).
