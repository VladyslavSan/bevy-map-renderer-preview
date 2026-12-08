bmr-app v0.18.0 (web)
Commit: cd7606cdf13b7e11e09a4a1b535cb57bf659aa15

bmr-app is the sample application of bmr, a Bevy-native renderer for
MapLibre-style vector maps. This is its browser build: it draws Berlin in a
page and streams OpenFreeMap tiles in the OpenFreeMap Liberty style.

RUN

  Serve the folder over http(s) (e.g. python -m http.server), open in a
  WebGPU browser.

  For example, in this folder:

    python -m http.server 8000

  then open http://localhost:8000/ in Chrome, Edge, Safari or Firefox. Opening
  index.html straight from the disk (file://) does not work: browsers refuse
  to load a WebAssembly module from there. Neither does a plain http address
  from another machine: browsers offer WebGPU only to https or localhost.

  On Windows, Python takes file types from the registry; if the page stays
  on "Loading the map", serve it with .js mapped to JavaScript:

    python -c "import http.server as h, mimetypes as m; m.add_type('text/javascript', '.js'); h.test(HandlerClass=h.SimpleHTTPRequestHandler)"

  The page's query string takes the command line's flags: ?tilt=60 tilts
  the map, ?shading=unlit turns the lighting off, ?style-url=<url> (percent-
  encoded) installs another style.

It needs WebGPU, which current Chrome, Edge, Safari and Firefox provide; a
browser without it shows a message instead of the map. It needs the network:
the tiles, the style, the fonts and the icons are all fetched from
OpenFreeMap by the page.

The attribution in the corner of the map is drawn from the tile source and
is required by OpenFreeMap's usage policy. It cannot be turned off.

CONTROLS

  Left drag              pan
  Shift + left drag      tilt
  Ctrl + left drag       rotate
  Mouse wheel, + / -     zoom (Q and E also zoom)
  One-finger drag        pan
  Two-finger pinch       zoom, and a twist turns the map
  L                      switch between lit and unlit shading
  ` (backquote)          open or close the debug panel
  Top-right corner       a click or a tap there opens or closes it too

FILES

  index.html             the page
  bmr_web.js             the JavaScript glue that loads the module
  bmr_web_bg.wasm        the application, as WebAssembly
  worker.js              starts a tile-preparing worker (the page runs a few)
  bmr_web_worker.js      the glue that loads the worker's module
  bmr_web_worker_bg.wasm the worker: decodes and builds tiles off the page
  LICENSE.md             the licence for bmr
  NOTICE.md              text and data mining are reserved
  THIRD-PARTY-NOTICES.md the licences of the libraries and fonts inside it
  README.txt             this file
