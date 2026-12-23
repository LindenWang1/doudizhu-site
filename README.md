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
| `pnpm sync-engine ../doudizhu` | Copies the rules engine from a checkout of the game |

## How It Fits with the Game

`src/engine` is an unchanged copy of the game's rules engine. The lesson hand, the shapes and the
practice spots all run on it, so the page can't teach a rule the game doesn't follow. Change the rules
in the game repo, then sync.

What the page says about the game is in `src/lib/game.ts`. While `released` is false, every Play button
leads to the lesson.

## Layout

| Folder | What's there |
| --- | --- |
| `src/app` | Pages for both languages, share images and global styles |
| `src/components` | The sections of the page, the table and the cards |
| `src/i18n` | All text in both languages |
| `src/lib` | The lesson hand, practice spots and scoring |

## License

[MIT](LICENSE)
