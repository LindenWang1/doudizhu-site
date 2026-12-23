# Dou Di Zhu Website

A one-page lesson that teaches **Dou Di Zhu (斗地主)** by playing one real hand from the deal to the
final score, with a full rules page, in English and Chinese. The game itself lives in
[doudizhu](https://github.com/LindenWang1/doudizhu).

*Linden Wang · 2026*

## Quick Start

```bash
pnpm install
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm test` | Checks the rules, the lesson hand, the practice spots and the scoring |
| `pnpm lint` | Lints, with a complexity limit of 10 per function |
| `pnpm build` | Builds the site |
| `pnpm update-fonts` | Downloads the Chinese fonts again with just the characters the site uses |
| `pnpm sync-engine ../doudizhu` | Copies the rules engine from a checkout of the game |

## How It Fits with the Game

`src/engine` is an unchanged copy of the game's rules engine. The lesson hand, the shapes and the
practice spots all run on it, so the page can't teach a rule the game doesn't follow. Change the rules
in the game repo, then sync.

What the page says about the game is in `src/lib/game.ts`. While `released` is false, every Play button
leads to the lesson.

## Changing Text

All text is in `src/i18n`. The Chinese fonts in `src/fonts` hold only the characters the site uses, so the
Chinese pages load quickly. After changing Chinese text, run `pnpm update-fonts`. The tests tell you if you
forget.

## Putting It Online

Set `NEXT_PUBLIC_SITE_URL` to the site's public address when you build, such as `https://example.com`. Share
links and the sitemap use it. On Vercel it's filled in for you.

## Layout

| Folder | What's there |
| --- | --- |
| `src/app` | Pages for both languages, share images and global styles |
| `src/components` | The sections of the page, the table and the cards |
| `src/pictures` | Screenshots of the game in each language |
| `src/i18n` | All text in both languages |
| `src/fonts` | The Chinese fonts and the ones share images use |
| `src/lib` | The lesson hand, practice spots and scoring |

## License

[MIT](LICENSE). The fonts in `src/fonts` are under the SIL Open Font License, in `src/fonts/licenses`.
