# AdRizz

**Ten ad styles your coding agent can draw entirely in code, in 35 languages.** Give it a product link and get finished feed and story ads. No image model, no API key.

[![Ten ads in ten styles and nine languages](docs/cover.jpg)](https://aijacob.github.io/adrizz/)

**[See all 700 demo ads in the gallery](https://aijacob.github.io/adrizz/)**

## Use it with a coding agent

```
npx skills add aijacob/adrizz
```

Then ask for an ad:

> Use AdRizz to make a "Riso print" ad for [your product link], in English and Arabic, as a feed post and a story.

The agent reads the product page, writes the copy, renders the images, looks at them and fixes what is wrong. [SKILL.md](SKILL.md) has the rules it follows, including never inventing a price or a claim.

## Use it yourself

```
git clone https://github.com/aijacob/adrizz
cd adrizz
npm install
npx playwright install chromium
node render.mjs --style swiss-dial --lang en,ar,ja
```

Images land in `out/`. `node render.mjs --list` shows the styles and their fields, and `--help` shows every option.

For your own ad, write a brief and run `node render.mjs --brief my-ad.json`:

```json
{
  "style": "y2k-chrome",
  "art": "speaker.png",
  "en": { "brand": "Old Port", "headline": "Turn it\nback up", "body": "A pocket speaker with a real volume knob.", "cta": "Out 15 January" }
}
```

`art` is your product on a transparent background. Eight of the ten styles take one; the other two keep their drawing.

## The styles

| Style | Good for |
|---|---|
| **Exploded blueprint** `exploded-blueprint` | Hardware, repairable goods, "how it is made" |
| **Front page** `front-page` | Launches, one surprising benefit, dry humour |
| **Loud block** `loud-block` | Apps, SaaS, fintech with a sense of humour |
| **Object chat** `plant-chat` | Smart home, services, anything with a personality |
| **Ramadan night** `ramadan-night` | Seasonal gifting, dates, perfume, hospitality |
| **Riso print** `riso-fruit` | Drinks, cafes, markets, festivals |
| **Swiss dial** `swiss-dial` | Offers about time: timers, delivery slots, short courses, appointments |
| **Till receipt** `till-receipt` | Food, bundles, pricing, "what you get" lists |
| **Silkscreen travel** `travel-poster` | Travel, events, property, weekend plans |
| **Y2K chrome** `y2k-chrome` | Drops, audio, streetwear, youth launches |

## What gets checked

The run fails, and says why, when copy is cut off, too small to read on a phone, too faint, on top of the picture, on top of other copy, or in the parts of the screen Stories cover. It also fails when a typeface has no glyph for a letter, so nothing silently falls back to a system font.

The checks cannot judge taste. Look at the images.

Stories only: Reels cover far more of the bottom of the screen than this layout allows for.

## Languages

Arabic, Bengali, Chinese, Dutch, English, Filipino, French, German, Greek, Gujarati, Hebrew, Hindi, Indonesian, Italian, Japanese, Kannada, Korean, Malayalam, Marathi, Persian, Polish, Portuguese, Punjabi, Romanian, Russian, Spanish, Swahili, Swedish, Tamil, Telugu, Thai, Turkish, Ukrainian, Urdu, Vietnamese.

Arabic, Urdu, Persian and Hebrew are laid out right to left.

**The demo copy has not been proofread by native speakers.** If something sounds off, please send a fix: each language is one file in `copy/`.

## Adding to it

- **A language:** one line in `lib/langs.mjs` and one file in `copy/`. A new script also needs a line in `METRICS` and a face in each style.
- **A style:** one file in `styles/`, with copy for every language. Copy the closest existing one.
- Run `npm test` before you send it.

Typefaces come from [Fontsource](https://fontsource.org) under their own open licences and are fetched the first time a language needs them. Every brand in the demos is invented.

MIT, by Athul Iyju Jacob
