# Đông Hồ · Vietnamese folk art for AI agents

[Tiếng Việt](README.vi.md)　·　[**Download the skill ↓**](https://raw.githubusercontent.com/Data-Art-ember/dong-ho-folk-art-generator/main/docs/dong-ho-folk-art-generator.zip)　·　[Watch the film · 2:48](https://data-art-ember.github.io/dong-ho-folk-art-generator/#film)　·　[Try six variations](https://data-art-ember.github.io/dong-ho-folk-art-generator/#studio)　·　[24 prints](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#collection)

[![Hội làng — a flute player on a buffalo, a wedding procession of mice and a family of pigs](docs/art/hoi-lang.png)](https://data-art-ember.github.io/dong-ho-folk-art-generator/)

*Hội làng · Village Festival. An AI illustration inspired by the folk prints of Đông Hồ, Vietnam.*

I made this skill to share my love of Đông Hồ, a colourful Vietnamese folk art tradition. Copy the [GitHub link](https://github.com/Data-Art-ember/dong-ho-folk-art-generator), ask your AI agent to install the skill, then describe any scene you like and see it take shape in the style of Đông Hồ prints.

In the village of Đông Hồ in northern Vietnam, a print begins with a sheet of dó paper. A brush leaves tiny flecks of ground shell that catch the light. The printmaker lays down one colour at a time, each from a different wooden block. The black outlines come last.

This open-source skill gives an AI agent a way to interpret a story through that visual language. Start with a memory, a photograph or one impossible detail.

> Paint a carp at the instant it clears the waterfall. Give it a dragon’s head, but let it keep the tail of a fish.

![A carp at the instant of transformation](docs/art/vu-mon.jpg)

## Make your first print

Install for Codex with Node.js and Git. Back up local edits before running the command, then start a new session.

```sh
npx -y skills@1.11.0 add Data-Art-ember/dong-ho-folk-art-generator#codex/skill -a codex -g -y
```

Alternatively, install from the ZIP

1. Download [the small skill ZIP](docs/dong-ho-folk-art-generator.zip) and extract it. The folder contains [SKILL.md](SKILL.md), six reference guides, agent settings and five example tests.
2. For Codex, place the extracted `dong-ho-folk-art-generator` folder in `~/.agents/skills/`. Start a new session. If you already have a copy, keep a backup before replacing it.
3. In a session with image generation, try this request.

```text
$dong-ho-folk-art-generator Paint a family posing for a Tết photograph.
Everyone looks at the camera except Grandma. She has just caught
her grandson stealing a piece of candied ginger. They share a smile.
```

![Grandmother and grandson sharing a glance at Tết](docs/art/doan-vien.png)

*Đoàn viên · Reunion. Illustrations show possible results. Outputs vary by model.*

**Working with text only?** Ask for a four-part prompt to take to your preferred image tool. The skill also supports photo adaptation and visual analysis. It contains no image model or API key.

## Films illustrating the Đông Hồ folk art skill

The skill guides an AI agent in creating still illustrations inspired by Đông Hồ. I made these three films separately to bring the stories in the prints to life. The skill does not generate video.

| [![The nine-tailed fox](docs/art/lam-ha-thanh-phong-film.jpg)](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#lam-ha-thanh-phong) | [![The carp becomes a dragon](docs/art/ca-chep-hoa-rong-film.jpg)](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#ca-chep-hoa-rong) | [![King Lê returns the sword](docs/art/vua-le-tra-guom-film.jpg)](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#vua-le-tra-guom) |
|:---:|:---:|:---:|
| **[The nine-tailed fox](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#lam-ha-thanh-phong) · 49 seconds** | **[The carp becomes a dragon](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#ca-chep-hoa-rong) · 40 seconds** | **[King Lê returns the sword](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#vua-le-tra-guom) · 40 seconds** |

[View the illustration of King Lê returning the sword](docs/art/vua-le-tra-guom.jpg)

## One story, six choices

[![Six variations of the carp story, exploring composition, subject, colour, paper, mood and calligraphy](docs/art/sau-ban-in.jpg)](https://data-art-ember.github.io/dong-ho-folk-art-generator/#studio)

Change the composition, the focal subject, the palette, the texture of the paper and ink, the mood, or the inscription and seal. [Explore the six studies](https://data-art-ember.github.io/dong-ho-folk-art-generator/#studio) or read the [variation guide](references/dong-ho-variation-engine.md).

## Watch the story

[![Watch the film featuring 24 prints — a brush spreading shell paste across paper](docs/art/giay-diep.png)](https://data-art-ember.github.io/dong-ho-folk-art-generator/#film)

[Play in browser](https://data-art-ember.github.io/dong-ho-folk-art-generator/#film) · [MP4](docs/dong-ho.mp4) · [Vietnamese subtitles](docs/dong-ho.vi.srt) · [English transcript](docs/transcript.md)

## Help improve the project

Try a [test case](evals/evals.json) against the [visual checklist](references/dong-ho-quality-gate.md). In an issue, share your prompt, model and the detail that needs attention. Artists, printmakers and readers of Hán Nôm are especially welcome. Please include sources for historical or inscription corrections.

The guides are written in Vietnamese. This edition includes notes on 24 prints. The [film](https://data-art-ember.github.io/dong-ho-folk-art-generator/?lang=en#film) shows all 24 prints from 00:32. The skill ZIP contains no photographs. [Image credits](NOTICE.md). The AI illustrations are contemporary interpretations. Have inscriptions checked before printing.

Created by [@Data-Art-ember](https://github.com/Data-Art-ember) · [MIT](LICENSE) · [Credits and sources](NOTICE.md)
