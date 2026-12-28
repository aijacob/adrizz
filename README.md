<div align="center">

# AdRizz

**Ads with a personality, drawn entirely in code.**

Give your coding agent a product link. Get finished feed and story ads in ten styles and 35 languages.<br>No image model. No API key. No design tool.

[![Test](https://github.com/aijacob/adrizz/actions/workflows/test.yml/badge.svg)](https://github.com/aijacob/adrizz/actions/workflows/test.yml)
[![npm](https://img.shields.io/npm/v/adrizz?color=0b0b0b)](https://www.npmjs.com/package/adrizz)
[![Licence: Apache 2.0](https://img.shields.io/badge/licence-Apache_2.0-0b0b0b)](LICENSE)

<a href="https://aijacob.github.io/adrizz/"><img src="docs/languages.webp" alt="Four AdRizz ads side by side, changing together through 14 languages including Arabic, Malayalam, Japanese, Hindi and Korean" width="100%"></a>

**[Open the gallery: 700 real renders you can flip through](https://aijacob.github.io/adrizz/)**

</div>

## Start

```bash
npx skills add aijacob/adrizz
```

Then ask your agent:

> Use AdRizz to make a "Riso print" ad for [your product link], in English and Arabic, as a feed post and a story.

It reads the product page, writes the copy, renders the images, looks at them, and fixes what is wrong. The rules it follows are in [SKILL.md](SKILL.md). The first one is never to invent a price or a claim.

## Ten styles

Each one is a whole idea, not a colour theme. Click one to see it in every language.

<table>
<tr>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#swiss-dial"><img src="docs/styles/swiss-dial.jpg" alt="Swiss dial ad" width="100%"></a><br><b>Swiss dial</b><br><sub>Offers about time: timers, delivery slots, short courses, appointments</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#plant-chat"><img src="docs/styles/plant-chat.jpg" alt="Object chat ad" width="100%"></a><br><b>Object chat</b><br><sub>Smart home, services, anything with a personality</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#riso-fruit"><img src="docs/styles/riso-fruit.jpg" alt="Riso print ad" width="100%"></a><br><b>Riso print</b><br><sub>Drinks, cafes, markets, festivals</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#ramadan-night"><img src="docs/styles/ramadan-night.jpg" alt="Ramadan night ad" width="100%"></a><br><b>Ramadan night</b><br><sub>Seasonal gifting, dates, perfume, hospitality</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#loud-block"><img src="docs/styles/loud-block.jpg" alt="Loud block ad" width="100%"></a><br><b>Loud block</b><br><sub>Apps, SaaS, fintech with a sense of humour</sub></td>
</tr>
<tr>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#travel-poster"><img src="docs/styles/travel-poster.jpg" alt="Silkscreen travel ad" width="100%"></a><br><b>Silkscreen travel</b><br><sub>Travel, events, property, weekend plans</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#y2k-chrome"><img src="docs/styles/y2k-chrome.jpg" alt="Y2K chrome ad" width="100%"></a><br><b>Y2K chrome</b><br><sub>Drops, audio, streetwear, youth launches</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#front-page"><img src="docs/styles/front-page.jpg" alt="Front page ad" width="100%"></a><br><b>Front page</b><br><sub>Launches, one surprising benefit, dry humour</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#exploded-blueprint"><img src="docs/styles/exploded-blueprint.jpg" alt="Exploded blueprint ad" width="100%"></a><br><b>Exploded blueprint</b><br><sub>Hardware, repairable goods, "how it is made"</sub></td>
<td width="20%" valign="top"><a href="https://aijacob.github.io/adrizz/#till-receipt"><img src="docs/styles/till-receipt.jpg" alt="Till receipt ad" width="100%"></a><br><b>Till receipt</b><br><sub>Food, bundles, pricing, "what you get" lists</sub></td>
</tr>
</table>

## Your product, not mine

Eight of the ten styles take your own picture. Give it a cut-out PNG, WebP or SVG and each style handles it in its own way: lit, standing on the floor, or reprinted in two inks.

<img src="docs/your-product.jpg" alt="An orange speaker on the left, then the same speaker in three finished ads: Y2K chrome, Object chat and Riso print" width="100%">

<sub>One SVG, three briefs. They are in <a href="examples/speaker">examples/speaker</a>. Swiss dial and Silkscreen travel keep their own drawings.</sub>

## It will not hand you a broken ad

Every render is measured before you see it. If something is wrong, the run fails and says what.

```
CHECK y2k-chrome.en.feed
      too small to read on a phone (18px, needs 22): Pre-order now from our online st
CHECK plant-chat.en.feed
      runs into the picture: on my way
```

It catches copy that is:

- cut off, or longer than its space
- too small or too faint to read on a phone
- on top of the picture, a busy background, or other copy
- in the top or bottom 14% of the screen, which Stories cover
- missing a letter in the typeface, so nothing falls back to a random system font

It cannot tell you whether the line is any good. Look at the images.

## Use it without an agent

You need [Node](https://nodejs.org) 20 or newer.

```bash
npx playwright install chromium     # once: the browser that draws the ads
npx adrizz --style swiss-dial --lang en,ar,ja
```

Images land in `out/`. For your own ad, write a brief:

```json
{
  "style": "y2k-chrome",
  "art": "speaker.png",
  "en": { "brand": "Old Port", "headline": "Turn it\nback up", "body": "A pocket speaker with a real volume knob.", "cta": "Out 15 January" },
  "ar": { "brand": "أولد بورت", "headline": "ارفع\nالصوت", "body": "سماعة جيب بمقبض صوت حقيقي.", "cta": "متوفرة ١٥ يناير" }
}
```

```bash
npx adrizz --brief my-ad.json
```

| Option | |
|---|---|
| `--list` | every style, the fields it needs, and the language codes |
| `--style`, `--lang` | one or more, comma separated |
| `--size` | `feed` (1080×1350), `story` (1080×1920), or both |
| `--art` | your product picture, if it is not in the brief |
| `--scale 2` | double resolution |
| `--out` | where the images go |

## 35 languages, set properly

Arabic · Bengali · Chinese · Dutch · English · Filipino · French · German · Greek · Gujarati · Hebrew · Hindi · Indonesian · Italian · Japanese · Kannada · Korean · Malayalam · Marathi · Persian · Polish · Portuguese · Punjabi · Romanian · Russian · Spanish · Swahili · Swedish · Tamil · Telugu · Thai · Turkish · Ukrainian · Urdu · Vietnamese

- **Every script gets its own typefaces**, matched to each style. The Malayalam chrome is still chrome.
- **Arabic, Urdu, Persian and Hebrew run right to left**, layout and characters included. The Swiss dial does not flip, because clocks run the same way everywhere.
- **Typefaces download only when a language needs them**, so an English ad does not cost you a Chinese font.

> [!NOTE]
> The demo copy has not been proofread by native speakers yet. If a line sounds off in your language, a fix is one small edit in [`copy/`](copy) and very welcome.

## Good to know

- **Is it AI-generated art?** No image model is involved. The styles are SVG and CSS code, built with AI coding tools. Your agent only writes the copy and picks the style.
- **Do the same inputs give the same ad?** Yes, with the same version of AdRizz and its browser.
- **Does it work for Reels?** No. Reels cover far more of the bottom of the screen than the story layout leaves clear.
- **Can I use the ads commercially?** Yes, the code is Apache 2.0. The typefaces come from [Fontsource](https://fontsource.org) under their own open licences.
- **Are the brands real?** The demo brands, prices and news stories are invented.

## Add to it

**A language** takes one line in [`lib/langs.mjs`](lib/langs.mjs) and one file in [`copy/`](copy). A new script also needs a line in `METRICS` and a face in each style.

**A style** is one file in [`styles/`](styles), plus copy in every language. Start from the closest one that exists.

```bash
git clone https://github.com/aijacob/adrizz && cd adrizz && npm install
npx playwright install chromium
npm test
```

---

Apache 2.0, by [Athul Iyju Jacob](https://github.com/aijacob)

**Using AdRizz in your own project?** If you share it or something built on it, keep the [NOTICE](https://github.com/aijacob/adrizz/blob/main/NOTICE) file with it, as the licence asks. A visible credit is optional and always welcome:

```md
[![Made with AdRizz](https://img.shields.io/badge/made_with-AdRizz-0b0b0b)](https://github.com/aijacob/adrizz)
```
