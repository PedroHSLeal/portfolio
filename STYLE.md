# Terminal / CLI

A developer-native, dark-only theme that presents the portfolio as an interactive
shell session. Tasteful over gimmicky: one accent color, hairline borders,
rectangular corners, no shadows or glows.

## Design principles

### Palette (dark-only)

| Token          | Hex       | Usage                                                          |
| -------------- | --------- | -------------------------------------------------------------- |
| `term-bg`      | `#0b0f0c` | Page background — near-black with a green tint                 |
| `term-panel`   | `#0f1510` | Terminal-window panels (repo cards)                            |
| `term-border`  | `#26362b` | 1px hairlines, box-drawing dividers                            |
| `term-dim`     | `#52685a` | Decorative glyphs only (tree branches, window dots, `★`, `⑂`)  |
| `term-muted`   | `#7e9884` | Secondary text — 6.2:1 on bg (WCAG AA)                         |
| `term-fg`      | `#d8e9dc` | Primary text — ~15:1 on bg                                     |
| `term-accent`  | `#4ade80` | Phosphor green — prompts, hover, emphasis — ~10:1 on bg        |

Single accent; every other hue is a step of the same green-gray scale.

### Typography

- JetBrains Mono everywhere (Google Fonts `<link>` in `index.html`, system-mono
  fallbacks). Runtime dependency; builds fine offline.
- 15px base size with 1.7 line-height — smaller than typical body text, kept
  readable through generous leading.

### Motif vocabulary

- **Hero = shell session:** `$ whoami` → name, `$ cat role.txt` → role,
  `$ cat tagline.txt` / `about.txt`, `$ echo $LOCATION`, ending in a blinking
  block cursor.
- **Section headings = commands:** `$ ls ./repos`, `$ cat ./experience.log`,
  `$ tree ./skills`, `$ cat ./contact.txt`.
- **Repo cards = terminal windows:** title bar with three dots and the repo
  name; body holds description, `lang ★ stars ⑂ forks`, and rectangular topic
  chips. One card style, used consistently.
- **Skills = `tree` output:** `├──` / `└──` / `│` glyphs over real nested lists.
- **Contact = runnable commands:** `$ mail you@example.com`, `$ open github.com/…`.
- **Nav:** brand as `~$ name`, links prefixed with `›`.
- **Dividers:** a clipped row of `─` box-drawing characters between sections.
- **Comments:** meta notes (sync status, footer stack) written as `# …`.

### Motion

- Exactly one animation: the hero block cursor, pure CSS `steps()` blink
  (~1.1s period). Disabled under `prefers-reduced-motion: reduce`.
- Smooth anchor scrolling only under `prefers-reduced-motion: no-preference`.
- No transitions, parallax, or glow effects.

### Accessibility

- Semantic HTML under the veneer: real headings, lists, landmarks; decorative
  glyphs are `aria-hidden` and `select-none`.
- Accent- and muted-on-black both pass WCAG AA; `term-dim` is reserved for
  purely decorative glyphs.
- Visible `:focus-visible` outline in the accent color; green `::selection`.

## Trade-offs

- **Memorable with developers, polarizing elsewhere.** Non-technical recruiters
  may read it as a screenshot of a terminal rather than a designed portfolio.
- **Dark-only.** No light mode; legibility suffers in bright sunlight or on
  badly calibrated projectors.
- **Monospace everything.** Hierarchy must come from weight, size, and color
  alone — there is no serif/sans contrast to lean on, and long-form prose reads
  slower in mono.
- **The motif assumes fluency.** Shell jokes land instantly with devs and not
  at all with everyone else; the ASCII chrome (tree glyphs, window dots) must
  stay subtle or the page turns into a screensaver.
