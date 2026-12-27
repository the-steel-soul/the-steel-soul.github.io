# Steel Soul Combat website

Public page of the mod: https://the-steel-soul.github.io/steel-soul-combat/

- The mod is in planning: no download yet, and the numbers have not been tested in the game.
- Edit `tools/texts.py` (texts in 8 languages) or `tools/build.py` (page), then run `python3 tools/build.py`.
- `bosses.js` + `boss-view.js` + `view3.js`: 3D bosses and Royal weapons (box models, textures in `assets/img/bosses.png`), drawn with `vendor/three.min.js`.
- `app.js` runs the weapon builder; `data.js` holds the weapon pixels, palettes and base numbers.
- Screens exist in Portuguese (`-pt.png`) and English (`-en.png`, used by the other languages).
- Weapons, Seals and moves are original art. Panels, HUD and material icons are Minecraft textures, used to show how the mod works.
