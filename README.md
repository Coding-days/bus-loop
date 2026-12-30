# Bus Loop

A bus parking puzzle game that installs on a phone from a link. No App Store needed.

## Play

Open the level grid and choose **Bus only** or **Mixed**. Each mode has
50 levels and its own completion count. The wallet is shared. Bonus bus
remixes continue after Bus 50. Earlier mixed levels 25–42 are now Mixed
1–18, with saved progress carried over.

In Bus only, match riders by colour and use any bay. In Mixed, match
colour and trip symbol. Buses, boats and planes use dedicated bays.
Upper bays take the same type as the bay below.

Both modes offer 1, 2 and 3 minute time trials with short maps and faster
boarding. Each clear scores one point. Gridlock skips the map while the
clock keeps running. Best scores are saved by mode and duration on this
device. Exit returns you to your regular level.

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
- `tools/difficulty.js`: run `node tools/difficulty.js mixed 50` or `node tools/difficulty.js bus 50` to count legal and winning moves along one solution without boosts. Unresolved alternatives are reported separately. Other routes may have different counts.
- `tools/tune.js`: rebuilds the original 24 bus levels at a target difficulty (`node tools/tune.js tune`).

The font is Baloo 2, under the SIL Open Font License (`fonts/LICENSE`).
