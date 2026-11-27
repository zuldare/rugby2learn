<div align="center">

<img src="web/public/og.png" alt="rugby2learn: rugby rules, explained for new fans" width="760">

# rugby2learn

**Rugby rules, explained for new fans.**<br>
A free, open-source interactive course, sibling of [patterns2learn](https://github.com/zuldare/patterns2learn).

**English** · [Español](README.es.md)

</div>

---

## Why it exists

Plenty of people start watching rugby (the Six Nations, the World Cup) and get lost: the referee blows the whistle and they don't know why, or they see a pile of players on the ground and can't tell what's going on. rugby2learn explains **what you are seeing on TV**, one rule at a time, in the same format as patterns2learn: short step-by-step lessons, a moving picture, a quiz and a cheatsheet.

## What you'll find

- 🏉 **Lessons of about 10 minutes** in **English and Spanish**, organised by what you see on screen: the basics, the fouls you see every minute, the game on the ground, set pieces and the referee.
- 🗺️ **An animated isometric pitch.** Players move step by step, and the lines TV never shows, such as the offside line, appear on the grass.
- 🧑‍⚖️ **The referee panel.** Every step shows the official signal the referee makes, what it means, the World Rugby law that applies and the sanction.
- ✅ **A quiz and a printable cheatsheet** with the lesson's signals, to keep on the sofa during the match.
- 🎨 **Three themes** (paper, blueprint, dark), keyboard navigation, screen-reader descriptions and respect for reduced-motion preferences.

**Version 1:** Tackle and ruck is out. Next come How scoring works, Passing backwards, Knock-on, Offside and Scrum.

## How it's built

It is a static [Astro](https://astro.build) site in strict TypeScript. The animation engine uses no animation library: each lesson is data (players on the pitch and what changes at each step), and a small player animates the difference between one step and the next. Like patterns2learn, it is built with [Claude Code](https://claude.com/claude-code) as a teammate: [design](docs/superpowers/specs/2026-11-27-rugby2learn-design.md), [plan](docs/superpowers/plans/2026-11-27-ruck-vertical-slice.md), [ADRs](docs/adr), and a script reviewed against the laws before each lesson is drawn.

<details>
<summary><strong>For developers</strong></summary>

```bash
mise install          # Node 26, pnpm 12
cd web
pnpm install
pnpm dev              # http://localhost:4321
pnpm test             # unit tests (vitest)
pnpm check            # astro check (types)
pnpm build            # static build in dist/ (validates every lesson)
pnpm test:e2e         # Playwright (uses /usr/bin/chromium locally)
```

- **Lessons:** `web/src/content/lessons/<slug>/` holds `scene.ts` (pitch, players, steps) plus `es.md` and `en.md`.
- **Validation:** the build fails if the texts and the scene steps diverge, a player lacks a team or shirt number, a move targets a hidden entity or leaves the frame, a signal is unknown, a law number does not match its key, or a related rule is not in the catalogue.
- **Deploy:** Vercel with Root Directory `web`.

</details>

## References

- **Source:** World Rugby, [*Laws of the Game*](https://passport.world.rugby/laws-of-the-game/). Every lesson is checked against the current edition, and the gestures follow the [official referee signals](https://passport.world.rugby/laws-of-the-game/match-official-signals/primary-referee-signals/).

The teams in the lessons are fictional. rugby2learn is not affiliated with World Rugby or any union or club.

## License

[MIT](LICENSE) © 2026 Jaime Hernández
