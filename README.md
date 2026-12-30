# Northlight Curling — Aurora Cup

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/hubhub464/northlight-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/hubhub464/northlight-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete, original curling match under the northern lights — one HTML
file, no network requests, no external assets, plays offline in any
desktop browser.

![Aim: predicted curl path, stopping reticle, draw/takeout weight zones](screenshots/2-aim.png)

## The match

You are **RED**. **Blue** is an AI skip that reads the house: it draws to
the button when the house is open and calls the takeout on your best
stone when you are lying shot. **3 ends, 4 stones each per end**, real
curling scoring (only the team with the closest stone scores, one point
per stone closer than the opponent's best), and the **hammer** — last
stone — goes to the team that did not score.

## How a throw works

1. **Aim** with the mouse. A dotted line predicts the stone's curling
   path, with a reticle where it will stop and a call on the shot
   ("DRAW — IN THE HOUSE" / "TAKEOUT WEIGHT").
2. **Set the curl** with A/D — the spin dial shows left, straight or
   right. Curl bites harder as the stone slows, like real ice.
3. **Hold** mouse or SPACE to charge. The power meter marks the DRAW
   and TAKEOUT weight zones so you can judge the weight at a glance.
4. **Release** to throw, then **sweep**: wiggle the mouse ahead of your
   stone inside the dashed sweep zone. Sweeping cuts friction, leaves
   brush marks and ice spray, and carries the stone farther — save a
   light draw or hold the line on a takeout.

Collisions are elastic with takeouts, guards and raises; hard hits
shake the sheet, spray ice and crack through the speakers. Hog line,
tee line and back line are all in play. A live **"★ RED LYING 2"**
readout and a gold ring on the shot stone tell you the score situation
at every moment, and the scoreboard tracks ends, stones remaining and
who holds the hammer.

## The scene

An aurora arena at night: animated northern-lights curtains reflected
in pebbled ice, stars, moon, snow-capped peaks, pine forest, falling
snow and floodlight glow around a sponsor-board sheet. Granite stones
with speckled bodies, coloured caps, rotating handles, ice reflections
and trails. Confetti when you take an end or the cup.

## Run it

```sh
open game/index.html   # or serve the folder: npx serve .
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/ with the game, screenshots and dossier.json
```

Controls: mouse aim · A/D spin · hold & release to throw · wiggle to
sweep · R restart. Touch works too.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
