# Stampbook

A 3D globe of everywhere I have been: visited countries are stamped in amber and every trip is drawn as a route, leg by leg, in the way I travelled it.

## Run it

There is no build step and nothing to install. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
# then open http://localhost:8000
```

## What it does

- **Globe** that flattens into a normal map as you zoom in. Long-haul flights follow the great circle, also across the date line.
- **Map and Satellite** views, switched top right. The choice is remembered.
- **Visited countries** are filled in. Click one for its name.
- **Trips** are listed in the side panel. Click one to fly to it, fade the others and list its stops; click a stop to zoom to it. Hover a stop on the map for its name and date.
- **Line styles** show how each leg was travelled: flight, train, car, bus or ferry. Car and bus legs follow the fastest road route without ferries; the other modes are drawn as great circles. A leg travelled out and back is drawn once.
- **Stats**: countries, share of the world's 195 countries, trips and kilometres travelled (great-circle distance).

## Add your travels

Everything lives in [data.js](data.js):

```js
countries: ['DE', 'PT', 'JP'],          // ISO 3166-1 alpha-2 codes
trips: [{
  name: 'Portugal', date: 'May 2023',   // date is free text
  color: '#ff5a5f',                     // optional, otherwise picked from a palette
  stops: [
    { name: 'Frankfurt', lat: 50.11, lng: 8.68 },
    { name: 'Lisbon', lat: 38.72, lng: -9.14, by: 'flight', date: '2023-05-02' },
  ],
}],
```

`by` on a stop says how you got there from the stop before. For a leg that is not on roads but should not be a straight line either, such as a boat along a river, add `via: [[lng, lat], ...]` with the points in between. Typos (unknown country codes, missing coordinates, unknown `by`) are reported in the browser console.

After adding or changing car or bus legs, fetch their road routes into `routes.js` (Node 18 or newer, no install):

```sh
node route.mjs
```

It only asks the router for legs it does not have yet. Legs without a road route are drawn as straight lines and listed in the browser console.

## Data sources

- Country borders: [Natural Earth](https://www.naturalearthdata.com/) 1:50m, public domain (`countries.js`)
- Map and satellite tiles: Esri World Street Map, World Imagery and Boundaries & Places
- Road routes: [Valhalla](https://valhalla.github.io/valhalla/) on the FOSSGIS server, map data © OpenStreetMap contributors (`routes.js`)
- Rendering: [MapLibre GL JS](https://maplibre.org/) 5.24.0 from unpkg
