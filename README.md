# The Kurdish Underground Railroad

An interactive, dark-themed visual storytelling app that traces the clandestine
escape route of an Iraqi Kurdish family fleeing the Anfal campaign in the late
1980s &mdash; from the mined border mountains of Iraqi Kurdistan, across Iran,
through a Syrian safe house, to political asylum in London (1988&ndash;1990).

The experience combines an interactive map, a timeline slider locked to
1986&ndash;1990, and glassmorphism location cards with narrative history and
source citations.

## Tech stack

- **Vite + React + TypeScript** &mdash; single-page static app
- **React-Leaflet** with CARTO dark tiles &mdash; interactive map (no API token required)
- **Tailwind CSS** &mdash; dark palette, glassmorphism overlays
- **Framer Motion** &mdash; camera pans, card slide-ins, timeline transitions

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

> Note: this project installs from the public npm registry. If your default
> registry blocks any package, run:
> `npm install --registry=https://registry.npmjs.org/`

## Build & deploy

```bash
npm run build      # type-checks and outputs static files to dist/
npm run preview    # serves the production build locally
```

The `dist/` folder is plain static files and can be deployed to any host
(Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3, etc.).

### GitHub Pages

After the repo is on GitHub, publish the built site to the `gh-pages` branch:

```bash
npm install
npm run deploy:pages
```

The site will be at **https://dill2017.github.io/kurdish-underground-railroad/** once
GitHub Pages is enabled (Settings → Pages → source: `gh-pages` branch).

## How to use

- Click **Begin the journey** on the intro splash.
- Navigate the 8 stops with the **timeline slider**, the **prev/next arrows**,
  the **left/right arrow keys**, or by clicking **map markers**.
- The map flies to each location; the location card shows the narrative,
  historical notes, a media placeholder, and clickable source citations.

## Project structure

```
src/
  data/routeData.ts        # 8 route steps: coords, narrative, notes, citations
  components/
    MapView.tsx            # Leaflet map, route polyline, markers, fly-to camera
    TimelineSlider.tsx     # 1986-1990 timeline with step notches + controls
    LocationCard.tsx       # glassmorphism narrative + citations card
  App.tsx                  # shared activeStep state + layout + intro splash
  index.css                # Tailwind + Leaflet dark overrides
  main.tsx                 # entry point
```

## Content & citations

All narrative text and citations are drawn from the historical record,
referencing organizations and reports including Human Rights Watch, UNHCR,
the Geneva International Centre for Justice, the Kurdistan Memory Programme,
MERIP, the Council on Foreign Relations, and the UK Home Office.

A final **"Continue the Story - Learn More"** step points to first-hand
survivor testimony (Kurdistan Memory Programme), documentaries, and the
primary human-rights record.

### Photographs

Each location card shows a photograph from **Wikimedia Commons** where possible
featuring Kurdish people, survivors, or refugee movement tied to that stage of
the route (late 1980s–early 1990s context). Steps that lack a suitable
period-specific portrait keep geographic images (e.g. Tehran). Every image is
freely licensed (CC BY / CC BY-SA / CC0 / public domain) and each card links to
its source file and author credit.
Image URLs use the stable `Special:FilePath` endpoint, and each card falls
back to a captioned placeholder if an image ever fails to load. Attribution
metadata lives alongside each step in
[src/data/routeData.ts](src/data/routeData.ts).

This project is intended as a respectful, educational reconstruction.
