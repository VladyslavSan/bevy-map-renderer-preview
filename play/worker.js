// bmr's tile-prepare worker (docs/web.md, "Threads"). The page starts one per core it can spare
// (`new Worker("./worker.js", { type: "module" })`) and sends it tile jobs; this file only loads
// the wasm module. Messages that arrive while it loads are buffered here and handed over in order,
// because a module worker's top level is asynchronous and a message nobody is listening for is
// dropped. A load that fails is reported to the page as a plain object, so the page can run the
// work itself instead of waiting for a worker that will never answer.
//
// A panic in the module is an uncaught error here. It is posted to the page with the tile this worker
// was preparing (`bmrTile`, set by the module; undefined between steps), which the Worker's own error
// event could not carry. The event is cancelled only once the post has succeeded; otherwise the page
// hears of it the ordinary way.
self.addEventListener("error", (event) => {
  self.postMessage({ crashed: String(event.message || "unknown error"), tile: self.bmrTile });
  event.preventDefault();
});
const early = [];
self.onmessage = (event) => early.push(event.data);
import("./bmr_web_worker.js")
  .then(async (module) => {
    await module.default();
    module.attach(early);
  })
  .catch((error) => {
    self.postMessage({ bootFailed: String((error && (error.message || error)) || "unknown") });
  });
