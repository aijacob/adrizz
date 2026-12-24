---
name: adrizz
description: Make finished static ads (feed 4:5 and story 9:16) from a product link or description, rendered in code in one of ten strong visual styles and 35 languages, including right-to-left. Use when someone asks for an ad, ad creative, a promo post or a story, a set of ad variations, or an ad in Arabic, Hindi, Malayalam or another language.
---

# AdRizz

You write the copy and pick the style. `render.mjs`, in this folder, draws the ad and checks it. There is no image model and no API key.

## Set up once

```
npm install
npx playwright install chromium
```

Run both in this folder. Typefaces are fetched from npm the first time a language is used.

## Make an ad

1. **Read the product.** Open the link, or use what you were told. Note the name, what it does, the price, the offer, the date, and what a buyer would worry about.
2. **Find the one idea.** One ad says one thing. Pick the fact that would make a stranger stop, not a list of features.
3. **Pick a style** whose joke or shape helps that idea. `node render.mjs --list` shows all ten with their fields. A number about time suits `swiss-dial`; a list of what you get suits `till-receipt`; a product with a personality suits `plant-chat`.
4. **Write a brief** (below) in a JSON file.
5. **Render it:** `node render.mjs --brief my-ad.json --out my-ads`
6. **Look at every image you made.** The checks catch copy that is cut off, too small, too faint, or on top of something. They cannot tell whether the picture fits the product or the line is any good.
7. **Fix and render again** until every line says `ok`, then hand over the PNG files.

## The brief

```json
{
  "style": "ramadan-night",
  "art": "lamp.png",
  "en": { "brand": "Old Port", "headline": "Light for\nlate suhoor", "body": "A dimmable lamp that never wakes the house.", "cta": "See the lamp" },
  "ar": { "brand": "أولد بورت", "headline": "ضوء\nلسحور هادئ", "body": "مصباح خافت لا يوقظ أهل البيت.", "cta": "شاهد المصباح" }
}
```

- `style`: an id from `--list`.
- `art`: optional product picture, relative to the brief. PNG or WebP with a transparent background, or SVG. **Without it the ad shows the demo product**, so supply one whenever the style takes one, unless the demo drawing really is what is being sold.
- One block of copy per language code. `\n` breaks a headline; two short lines work best.
- `copy/en.json` has a complete example of every style. The copy is rejected with a clear reason if a field is missing, misspelt or the wrong shape.

`swiss-dial` and `travel-poster` do not take a picture. Use `travel-poster` only for water, mountains or getting away. If nothing fits, edit the SVG in `styles/<id>.mjs`.

## Rules for the copy

- **Never invent facts.** Prices, dates, discounts, ratings, stock levels and results come from the product page or the person. If the style needs a fact you do not have, ask, or write around it.
- No made-up reviews, customers or press quotes. `front-page` is a joke in newspaper form: keep its "Advertisement" label, use an obviously silly paper name, and never copy a real newspaper.
- Headline: up to about five words a line. Body: one or two sentences. Button: two to four words.
- Write each language fresh, so the idea lands there; do not translate word for word. Use the numerals and currency order readers expect. Tell the person that a native speaker should read it before it runs.
- No emoji: the typefaces cannot draw them.
- For Meta, Google, LinkedIn or TikTok, you can also check limits and policy wording with `npx adproof check ads.json`.

## When a check fails

| It says | Do this |
|---|---|
| too long for its space, too small to read | Cut words. Do not shrink the type. |
| runs into the picture, crosses the frame | Shorten that line, or break it in a different place |
| there is more copy than the layout can hold | Remove a row, a message or a sentence |
| overlaps | Shorten the longer of the two |
| missing from the typeface | Remove the symbol or emoji it cannot draw |

## Sizes

`feed` is 1080 by 1350. `story` is 1080 by 1920 with copy kept out of the top and bottom 14%, for Stories. Reels cover far more of the bottom of the screen, so do not use it there. Add `--scale 2` for double resolution.
