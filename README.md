# Sunny Farm: Harvest Rush

Original 2D farm time-management game. Eight campaign levels, animal feeding and production, workshops, market deliveries, foxes, local medals and fullscreen. No external runtime dependencies or paid assets.

## Play locally
```sh
python3 -m http.server 8080
```
Open http://localhost:8080. Run `npm test` with Node.js 20+.

## Publish
In Settings → Pages, select Deploy from a branch, main, / (root). The project is static and needs no build or secrets. Expected URL: https://ilenut.github.io/sunny-farm/

## Structure
- src/model.js: simulation and campaign
- src/art.js: original procedural vector artwork
- src/main.js: browser input, UI, rendering loop and progress
- test/model.test.js: simulation unit tests

Initial playable foundation; visual polish and campaign balancing require browser playtesting.
