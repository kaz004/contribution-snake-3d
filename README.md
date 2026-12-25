# Contribution Snake 3D

Your GitHub contributions as a 3D snake game that plays by itself on your profile.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="examples/snake-dark.svg">
  <img alt="A purple snake eating a 3D contribution calendar while the score counts up" src="examples/snake-light.svg" width="100%">
</picture>

- Busier days are taller blocks, and your six biggest days glow
- The snake grows as it eats, and the score counts your real contributions
- It takes a new route every day, then a black hole swallows it and the game restarts
- Follows GitHub's dark and light themes
- No dependencies: a few small files that read your public calendar and draw two SVGs

## Add it to your profile

You need a profile repository, which is a public repository with the same name as your username.

**1.** In that repository, create `.github/workflows/snake.yml`:

```yaml
name: Snake

on:
  schedule:
    - cron: "0 3 * * *"
  workflow_dispatch:

permissions:
  contents: write

jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: kaz004/contribution-snake-3d@v1
        with:
          output: snake
          snake: purple
      - name: Save the pictures
        run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add snake
          git diff --cached --quiet || (git commit -m "Update the snake" && git push)
```

**2.** Add this to your `README.md`:

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="snake/snake-dark.svg">
  <img alt="My contributions as a snake game" src="snake/snake-light.svg" width="100%">
</picture>
```

**3.** Open the **Actions** tab, choose **Snake** and press **Run workflow**. After that it updates every day.

## Options

| Input | Default | What it does |
|---|---|---|
| `snake` | `purple` | Snake colour: `purple`, `blue`, `pink` or `orange` |
| `title` | `Contribution snake` | Heading at the top left |
| `subtitle` | It eats my last 182 days… | Line under the heading |
| `username` | Owner of the repository | Whose contributions to draw |
| `output` | `dist` | Folder for `snake-dark.svg` and `snake-light.svg` |
| `token` | The workflow's own token | Used to read the calendar |

## Try it on your computer

With Node 20 or newer and the [GitHub CLI](https://cli.github.com):

```sh
git clone https://github.com/kaz004/contribution-snake-3d
cd contribution-snake-3d
GITHUB_TOKEN=$(gh auth token) INPUT_USERNAME=your-name node src/main.mjs
```

Then open `dist/snake-dark.svg` in a browser. Run `npm test` to run the tests.

## Good to know

- Private contributions count only if you show them on your profile.
- On a phone the picture shrinks to fit, so the small text is hard to read.

Ideas and bug reports are welcome in [Issues](https://github.com/kaz004/contribution-snake-3d/issues).

## Licence

[MIT](LICENSE)
