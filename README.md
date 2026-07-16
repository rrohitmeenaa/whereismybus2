# Where Is My Bus?

A polished, frontend-only transit tracking experience built for GitHub Pages. It simulates live fleet movements, ETAs, occupancy, service status, searches, favourites, and an operational dashboard—without a backend or build step.

## Features

- Live Leaflet / OpenStreetMap fleet map with animated bus positions and status popups
- 100 deterministic, realistic simulated buses spanning 12 routes
- Dynamic bus, route, stop, and destination search with filters and suggestions
- Live ETA countdowns, occupancy indicators, saved favourites, and recent searches
- Route timelines, network analytics powered by Chart.js, responsive layouts, and dark mode
- Toast messages, keyboard-friendly controls, skeleton loading states, counters, 404 page, and scroll-to-top

## Run locally

Open `index.html` directly, or use VS Code Live Server. Internet access is required for Leaflet tiles, Google Fonts, Font Awesome, and Chart.js CDN assets.

## Screenshots

_Add product screenshots here after deployment._

## Structure

```
index.html          Landing page
pages/              Search, routes, dashboard, about, contact and sign-in
css/                Layered global, navigation, card, dashboard and motion styles
js/                 ES modules for data, storage, maps, search, dashboard and UI
assets/             Reserved for local images, icons and animation assets
```

## Deployment

Push this repository to GitHub and enable GitHub Pages from the main branch. No installation, server, or compilation is required.

## Future improvements

- Connect GTFS-Realtime and a routing API
- Add authentication and per-user cloud favourites
- Introduce stop-level push notifications and accessibility preferences
# whereismybus
