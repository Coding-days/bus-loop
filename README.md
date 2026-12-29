# Bus Loop

A bus parking puzzle game that installs on a phone from a link. No App Store needed.

## Put it on an iPhone

1. Open the game's link in Safari.
2. Tap Share (it may be under the ⋯ button), then **Add to Home Screen**.
3. Leave **Open as Web App** on if it is shown, and tap **Add**.

It works offline after the first open. Progress is saved on that phone.

## Send out an update

    node tools/release.js "What changed, in one short line"
    git commit -am "What changed" && git push

Phones look for a new version each time the game is opened. When there is one, they show
"Update available" with that line, and tapping Update loads it. Progress is kept.

## Files

- `index.html`: the whole game. The `engine` script holds the rules, levels and solver.
- `sw.js`: the offline copy and updates. `version.json`: the current version and its note.
- `tools/prove.js`: proves every level can be won. Run it after changing levels.
- `tools/tune.js`: rebuilds the levels at a target difficulty (`node tools/tune.js tune`).

The font is Baloo 2, under the SIL Open Font License (`fonts/LICENSE`).
