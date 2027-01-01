import re
U='https://geoff-maddock.github.io/cutups-guide/'
f='/home/user/cutups-guide/index.html';t=open(f).read()
t=re.sub(r'<meta name="claude:search"[^>]*>',f'''<meta name="description" content="31 years of Cutups DJ sets, 1996 to now, as the guide to an old dungeon game.">
<link rel="canonical" href="{U}"><meta property="og:title" content="Cutups, the guide"><meta property="og:description" content="31 years of DJ sets, 1996 to now, as the guide to an old dungeon game."><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:image" content="{U}cover.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="i/ic-skull.webp">''',t,1)
t=re.sub(r'(src|href)="(style\.css|\w+\.js)"',r'\1="\2?v=4"',t)
open(f,'w').write(t)
open('/home/user/cutups-guide/README.md','w').write(f'''# Cutups, the guide

**Visit the site: {U}**

[![The cover of the guide]({'cover.png'})]({U})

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
''')
