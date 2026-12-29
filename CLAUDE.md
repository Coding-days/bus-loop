# Working on Bus Loop

- The live site is GitHub Pages, served from the root of `main`. A push goes straight to players' phones.
- Before every push, run `node tools/release.js "What changed, in one short line"`. Without it, phones never see the update. The line is shown to players.
- After changing levels or rules, run `node tools/prove.js`. No line may report a level that can't be won.
- `index.html` is the whole game, in plain HTML, CSS and JavaScript with no build step. Keep it that way.
- Players' progress is in localStorage under `busloop`. Keep old saves loading.
