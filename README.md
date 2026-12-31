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
- src/art.js: illustrated sprite renderer and asset preloading
- src/main.js: browser input, UI, rendering loop and progress
- test/model.test.js: simulation unit tests

Initial playable foundation; visual polish and campaign balancing require browser playtesting.

## Campaign upgrades
Earn up to three stars per level. Replaying a level awards only the improvement over your best medal. Buy permanent improvements on the campaign map. Saves are local to the browser. Artwork is bundled in assets/.

## Controls
Click or drag over products to collect them. Click bare pasture to plant grass, the well to refill, and workshops to build or process goods. Sound is synthesized locally and can be toggled in the HUD. Desktop layout uses side controls; compact screens retain a bottom tray.

## Advanced production (levels 4–8)
Upgrade owned workshops with mission coins, then switch between basic and advanced recipes when idle. Bakery: cake + flour → pie. Dairy: cheese → butter. Weaver: cloth → yarn. Helicopter delivers four flour for 35 coins; incubator hatches a hen from one egg and 20 coins. Existing campaign medals remain valid.

## Learning and pace
Missions open with a briefing. First-time players have an untimed practical introduction to planting, collecting and selling. Default speed is 0.65×; toggle 1× or 0.4× in the HUD. Guide pauses the simulation. Hover or keyboard-focus controls for contextual recipes, prices and requirements.

## Market loading
Click the truck (or press S) to pause the farm and open the cargo manifest. Select precise quantities, inspect ingredient labels and expected proceeds, then dispatch. Click a warehouse product or the Sell button to open the same paused manifest. Selection starts empty; Cancel or Escape discards it without selling. Only Send truck removes goods and resumes the simulation.

The market has separate Warehouse and Truck panels. All loads as many units of one product as fit; All on the truck returns that product to the warehouse. Counts are previews until dispatch; cancelling preserves the inventory.

## Timing and difficulty
The mission timer counts up. Gold and silver have visible target times; bronze is awarded for completion regardless of duration. Practice and paused menus do not count. Animal production is slower and staggered; well-fed animals are required to produce. Medal targets use simulation time (not wall-clock time when speed is changed).

## Rendering polish
Interactive objects use cached alpha-mask outlines on hover and press. The original terrain stays centered within a matte frame; side areas do not reuse stretched terrain. Animals can be inspected without accidentally planting grass.

## Central HUD
The farm uses a centered shell containing the top money, time, objectives, animal shop and bottom workshops, warehouse and market controls. The warehouse capacity meter is persistent, animates on inventory changes, and turns amber at 80% and red when full. Existing storage limits are 24/32/40 units with upgrades.

## Audio assets
Upload sound packs to `assets/audio/inbox/` with their original filenames and license files. See `assets/audio/README.md` for recommended sources. The current synthesized audio remains until recordings are selected and wired to events.

## Campaign progression
Eight missions now introduce features in order: eggs, bakery, dairy, incubator, sheep/weaver, pie and flour logistics, predators/butter, final yarn production. All unlocks are declared in the level specification. Permanent upgrades remain optional and future workshop/cage upgrades are gated by mission progress. A deterministic campaign simulation exercises the complete economy on three seeds per mission without upgrades; medal targets are based on simulated completion times, not a hard deadline. UI remains icon-first.
