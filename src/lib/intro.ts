// Tiny external store: flips to true once the first-load preloader has lifted,
// so hero animations can wait for it (and run immediately on client navigation).
let done = false;
const subs = new Set<() => void>();

export const intro = {
  finish() {
    if (done) return;
    done = true;
    subs.forEach((f) => f());
  },
  subscribe(f: () => void) {
    subs.add(f);
    return () => subs.delete(f);
  },
  get: () => done,
  server: () => false,
};
