# Northlight Curling — Aurora Cup

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/hubhub464/northlight-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/hubhub464/northlight-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete, original curling match under the northern lights — one HTML
file, no network requests, no external assets, plays offline in any
desktop browser.

## The match

You are **RED**. **Blue** is an AI skip that reads the house: it draws to
the button when the house is open and calls the takeout on your best
stone when you are lying shot. **3 ends, 4 stones each per end**, real
curling scoring (only the team with the closest stone scores, one point
per stone closer than the opponent's best), and the **hammer** — last
stone — goes to the team that did not score.

## How a throw works

1. **Aim** with the mouse (Up/Down fine-tunes). The dotted line is an
   exact simulation of the real physics — same friction, same curl —
   ending in a reticle where the stone will stop, or at first contact,
   with a call on the shot ("DRAW — IN THE HOUSE" / "TAKEOUT —
   CONTACT!" / "TOO LIGHT — HOG LINE!").
2. **Set the curl** with A/D — the spin dial shows left, straight or
   right. Curl bites harder as the stone slows, like real ice.
3. **Hold** mouse or SPACE to charge. The power meter marks the DRAW
   and TAKEOUT weight zones so you can judge the weight at a glance.
4. **Release** to throw, then **sweep**: wiggle the mouse ahead of your
   stone inside the dashed sweep zone. Sweeping cuts friction, leaves
   brush marks and ice spray, and carries the stone farther — save a
   light draw or hold the line on a takeout.

Collisions are elastic with takeouts, guards and raises, integrated in
fixed substeps so hard hits never tunnel; they shake the sheet, spray
ice and crack through the speakers. The hog-line rule is enforced — a
stone that stops short of the red line without touching another is
removed. A live speed meter shows the running stone and lights up
while your sweeping is actually cutting friction. P pauses, M mutes,
H opens the how-to-play card. A live **"★ RED LYING 2"**
readout and a gold ring on the shot stone tell you the score situation
at every moment, and the scoreboard tracks ends, stones remaining and
who holds the hammer.

## The scene

An aurora arena at night: animated northern-lights curtains reflected
in pebbled ice, stars, moon, snow-capped peaks, pine forest, falling
snow and floodlight glow around a sponsor-board sheet. Granite stones
with speckled bodies, coloured caps, rotating handles, ice reflections
and trails. Confetti when you take an end or the cup.

## Architecture (single file, clear modules)

- **Physics core** — fixed-substep integrator; friction and curl that
  bites as speed drops; the aim prediction is the same simulation run
  forward, so the dotted line never lies. Elastic stone collisions,
  hog-line rule, sweeping that locally cuts friction.
- **AI skip** — reads the house every throw: draws to the button when
  open, guards in front when lying shot late in the end, calls the
  takeout on the current shot stone, and plays a freeze/raise when a
  direct hit is blocked. Weight scales with distance to target.
- **Match engine** — ends, hammer rotation, real curling scoring
  (closest stone's team scores one per stone beating the opponent's
  best), live "lying" computation after every stone.
- **Presentation** — canvas renderer: aurora sky, pebbled ice, brush
  marks that persist, ice spray particles, screen shake on takeouts,
  synthesized WebAudio sounds (release, sweep, collision, scoring).

## Run it

```sh
open game/index.html   # or serve the folder: npx serve .
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/ with the game, screenshots and dossier.json
```

Controls: mouse aim · A/D spin · Up/Down fine aim · hold & release to
throw · wiggle to sweep · P pause · M mute · H help · R restart.
Touch works too, including touch sweeping.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
