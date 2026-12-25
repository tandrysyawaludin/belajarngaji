import { readCalm } from "@/lib/calm";

// Celebration confetti, loaded lazily: canvas-confetti is only needed at the
// moment a child finishes something, so it stays out of every game's initial
// bundle on a phone. It also honours Calm Mode and the OS reduced-motion
// setting — a calm child gets the same stars and praise, just no burst of
// flying pieces (CSS rules cannot still a JS canvas animation).

// @types/canvas-confetti uses `export =`, while the runtime module also
// provides a default export — accept either shape when the chunk loads.
type ConfettiFn = typeof import("canvas-confetti");
type ConfettiOptions = Parameters<ConfettiFn>[0];

let confettiPromise: Promise<ConfettiFn | null> | null = null;

function prefersStillness(): boolean {
  return (
    readCalm() ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function fireConfetti(options?: ConfettiOptions): void {
  if (typeof window === "undefined" || prefersStillness()) return;

  confettiPromise ??= import("canvas-confetti")
    .then(
      (mod) =>
        (mod as unknown as { default?: ConfettiFn }).default ??
        (mod as unknown as ConfettiFn),
    )
    .catch(() => {
      // Offline or a stale chunk: stay quiet now, retry next celebration.
      confettiPromise = null;
      return null;
    });

  void confettiPromise.then((confetti) => {
    // Re-check in case Calm Mode was switched on while the chunk loaded.
    if (!confetti || prefersStillness()) return;
    confetti({ ...options, disableForReducedMotion: true });
  });
}
