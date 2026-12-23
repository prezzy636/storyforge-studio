(() => {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .then((registration) => {
        registration.update().catch(() => {});
        console.info("StoryForge offline support is ready.", registration.scope);
      })
      .catch((error) => console.warn("StoryForge offline support could not start:", error));
  });
})();
