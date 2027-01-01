# Cutups, the guide

**Visit the site: https://geoff-maddock.github.io/cutups-guide/**

[![The cover of the guide](cover.png)](https://geoff-maddock.github.io/cutups-guide/)

The DJ CV of Cutups, a Pittsburgh DJ, laid out as the guide to an old dungeon game. It holds 654 gigs from April 1996 to now, 306 gig set lists, 92 recorded mixes (12 play on the page), photos, a map of out-of-town gigs, and a few games.

## What is here

- `index.html`, `style.css`, `app.js`: the page, the gig log, the tracklists and the mix player
- `fx.js`: lights the pixel figures live, so the cursor works as a lamp
- `games.js`: idol fights, dice, the fire and the rave
- `alive.js`: the logo whose letters crawl off, and the DJs who melt into each other
- `trans.js`: the jaws, gates and other transitions
- `gigs.json`, `sets.json`, `mixes.json`: the data
- `g/`, `i/`, `s/`: figures, pictures and photos, and still versions for browsers without WebGL
- `m/`: the mixes
- `source/`: the C++ and Python that draw the figures and build the page. It is kept for reference and needs inputs that are not in this repo.

There is no build step to run the site. To see it on your own machine, run `python3 -m http.server` in this folder.

The code, art, photos and mixes are not licensed for reuse.
