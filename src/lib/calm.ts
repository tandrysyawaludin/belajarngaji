// Calm Mode: one tiny localStorage flag that stills decorative motion
// (floating, twinkling, drifting, falling snow) across the whole app via
// `html[data-calm="true"]` rules in globals.css. Game logic never depends
// on animation/transition end events, so stilling motion cannot break play.
// The bootstrap script runs before paint so a returning child who chose
// calm never sees a burst of motion first.

export const CALM_STORAGE_KEY = "belajarngaji:calm";

export const CALM_BOOTSTRAP_SCRIPT = `(() => {
  try {
    if (localStorage.getItem("${CALM_STORAGE_KEY}") === "1") {
      document.documentElement.dataset.calm = "true";
    }
  } catch (_) {}
})();`;

export function readCalm(): boolean {
  if (typeof window === "undefined") return false;
  if (document.documentElement.dataset.calm === "true") return true;
  try {
    return window.localStorage.getItem(CALM_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeCalm(calm: boolean): void {
  if (typeof window === "undefined") return;
  if (calm) {
    document.documentElement.dataset.calm = "true";
  } else {
    delete document.documentElement.dataset.calm;
  }
  try {
    if (calm) {
      window.localStorage.setItem(CALM_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(CALM_STORAGE_KEY);
    }
  } catch {
    /* private mode — calm still applies for this visit */
  }
}
