# Bus Loop

A bus parking puzzle game that installs on a phone from a link. No App Store needed.

## Play

Open the level grid to pick a map or a 1, 2 or 3 minute time trial.
Levels 25–42 add city buses, island boats and flights. Match the colour and
transport symbol on each group of riders. Each vehicle needs a free bay of
its own type. Upper bays take the same type as the bay below.

Time trials use short mixed maps and faster boarding. Each cleared map
scores one point. Gridlock skips the map and the clock keeps running.
Best scores are saved separately for each duration on this device.
Exit returns you to your regular level.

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
