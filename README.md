# Reagent: Edexcel A Level Chemistry equations

A revision site for testing yourself on the equations in Edexcel A Level Chemistry (9CH0).
Equations are grouped by topic, numbered 1–19 to match the
[ChemRevise Edexcel revision guides](https://chemrevise.org/3-edexcel-revision-guides/),
which follow the specification's topic order.

- **Practise**: you see a reaction, write the equation (on paper or in the box), reveal the
  answer with conditions and notes, then mark yourself: *Didn't know it*, *Nearly*, or *Knew it*.
- **Spaced repetition**: wrong answers come back in the same session and tomorrow; right
  answers come back after 1, 3, 7, 14, then 30 days.
- **Dashboard**: what's due today, how many are known, need review, have never been reviewed,
  or haven't been seen in a set number of days (stale), per topic and overall.
- **All equations**: browse, search and filter by status, with a "hide answers" mode.
- **Progress** is saved in each visitor's own browser (`localStorage`). Nothing is stored on a
  server, so everyone who uses the site has separate progress. To move progress to another
  device, use **Settings & sync → Copy progress code** and paste it there; imports merge,
  keeping the most recent result for each equation.

Built with Vite, React and TypeScript. It compiles to static files, so it runs on GitHub Pages.

## Run locally

```sh
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch.
2. In the repository go to **Settings → Pages**, and under *Build and deployment* set
   **Source** to **GitHub Actions**.
3. Every push to `main` now builds and publishes the site (see `.github/workflows/deploy.yml`).
   The address is shown in the Actions run and on the Pages settings page, usually
   `https://<username>.github.io/<repository>/`.

## Editing the equations

All equations are in [`src/data/equations.ts`](src/data/equations.ts). The answer shorthand
is turned into proper formatting automatically:

| Write | Shows as |
| --- | --- |
| `H2SO4` | H₂SO₄ (digits after a letter or bracket become subscripts) |
| `Fe^3+`, `e^-`, `SO4^2-` | Fe³⁺, e⁻, SO₄²⁻ |
| `->`, `<=>` | →, ⇌ |
| `-[CH2-CH2]-_n` | subscript *n* |

Each equation has an `id`. Progress is stored by id, so **don't change an id once the site is
in use**: add new equations with new ids instead.
