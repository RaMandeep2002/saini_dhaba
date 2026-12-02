/** Seeded RNG so procedural scenery looks the same on every load. */
export function rng(seed = 7) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}
