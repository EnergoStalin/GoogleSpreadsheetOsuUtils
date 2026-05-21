# :warning: Notice

Due to shared google ip pool it became practically unusable with new bancho rate limits.

# GoogleSpreadsheetOsuUtils
[![clasp](https://img.shields.io/badge/built%20with-clasp-4285f4.svg)](https://github.com/google/clasp)

Adding some osu api functionality to your google spreadsheets.

## Installing

Install nodejs preferrably using [volta](https://docs.volta.sh/guide/getting-started) and [pnpm](https://pnpm.io/installation).

Run this in terminal after replacing values in <>
```sh
set -e

git clone --depth 1 https://github.com/EnergoStalin/GoogleSpreadsheetOsuUtils.git
cd GoogleSpreadsheetOsuUtils
pnpm install
pnpm exec clasp login
pnpm run add <your spreadsheet id>
pnpm exec clasp push --force
```

Reload page and inside extensions navbar should appear GoogleSpreadsheetOsuUtils.

Next set up client credentials from your oauth2 app in and were ready to use functions.

> Ps. maybe i need publish this as google workspace app but look at how crazy their approval [flow](https://developers.google.com/static/workspace/marketplace/images/publish-flow-diagram.png). So maybe sometime but definetely not now.

## :flushed: Features
- Support of most common user and beatmap queries needed
  > If something not present you still can get it by using functions with Property or Properties suffix which extra argument is needed raw json property
- Configurable caching on document side
- Configurable refresh trigger through checkbox [see](https://github.com/EnergoStalin/GoogleSpreadsheetOsuUtils/blob/master/src/utils/refresh.ts)
  > Using like this *=if(RefreshToggle!$A$1=true, FetchOsuUserPP(cell),)*. Then just add custom trigger to refreshToggle function in script trigger section and it should recalculate all formulas writed as mentioned above
- Global mode setting i.e.(osu - STD, taiko - Taiko, fruits - CtB, mania - Mania)

## :pencil: [Functions](https://github.com/EnergoStalin/GoogleSpreadsheetOsuUtils/blob/master/src/Bindings.ts)
## [Example spreadsheet](https://docs.google.com/spreadsheets/d/1HpWxFAGKEV67z1sOfvvDEXcgD4Yxz4XinJBFm4Qa6fQ/edit?usp=sharing)
> **Warning**
> Untested on large amount of data but in theory should perform well.
