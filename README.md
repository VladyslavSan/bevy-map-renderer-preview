# bevy-map-renderer preview

The public preview of **bevy-map-renderer**, a renderer for MapLibre-style vector maps written in Rust on the Bevy
engine. It reads MapLibre style JSON and Mapbox Vector Tiles, and draws fills, lines, labels and 3D buildings with
lit shading, sun shadows, sky and fog.

**Live site: https://vladyslavsan.github.io/bevy-map-renderer-preview/**

[![Central Berlin, tilted, rendered in the browser. Click to open the map.](hero.png)](https://vladyslavsan.github.io/bevy-map-renderer-preview/play/)

This repository holds only the built browser player, the landing page and the release builds. The renderer's source
code is private and is not in this repository.

## What is here

- **The browser player**, served by GitHub Pages at
  [`play/`](https://vladyslavsan.github.io/bevy-map-renderer-preview/play/). It needs a browser with WebGPU: a current
  Chrome or Edge on a desktop computer is the safe choice. `play/version.json` names the version and the commit it was
  built from.
- **The app for Windows, macOS, Linux and Android**, on the
  [Releases page](https://github.com/VladyslavSan/bevy-map-renderer-preview/releases). Each archive holds a
  `README.txt` with the controls. The Android APK is installed by hand.
- **The landing page**: `index.html`, with `og.png`, `hero.png` and the icons, all drawn by the renderer or made for
  this site.
- `index.html` and `play/index.html` carry `tdm-reservation` and `tdm-policy` meta tags.

Every build streams tiles, the style, fonts and icons from [OpenFreeMap](https://openfreemap.org/), and needs the
network.

## Licence

The renderer is **not open source**.

- `LICENSE.md`: the builds are licensed under the PolyForm Noncommercial License 1.0.0. Commercial use needs a separate
  commercial licence from the copyright holder.
- `NOTICE.md`: text and data mining rights are reserved, and training a machine-learning model for a commercial entity
  is commercial use.
- `THIRD-PARTY-NOTICES.md`: the third-party components in the builds, with their licences.

Commercial licensing: [vladyslav.odobesku@gmail.com](mailto:vladyslav.odobesku@gmail.com)

## Map data and attribution

The builds draw OpenFreeMap's Liberty style. OpenFreeMap: MIT. The Liberty design (a fork of OSM Liberty, from OSM
Bright): BSD-3-Clause code and CC BY 4.0 design. Every map drawn by the builds displays:

> OpenFreeMap © OpenMapTiles Data from OpenStreetMap

Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
