/**
 * "Story" scroll value shared between the DOM and the 3D scene without React re-renders.
 *   0 → 1   hero (drive in & pull into the dhaba)
 *   1 → 2   welcome (walk past the counter into seating)
 *   2 → 5   dishes / menu / reviews (3D paused behind opaque sections)
 *   5 → 6   visit (camera pulls back out to the highway)
 */
export const story = { s: 0, hero: 0 }

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function updateStory() {
  const y = window.scrollY
  const vh = window.innerHeight
  const hero = document.getElementById('top')
  const welcome = document.getElementById('welcome')
  const visit = document.getElementById('visit')
  if (!hero || !welcome || !visit) return

  const heroRange = Math.max(1, hero.offsetHeight - vh)
  const h = clamp01(y / heroRange)
  story.hero = h

  const wTop = welcome.offsetTop - vh
  const w = clamp01((y - wTop) / Math.max(1, welcome.offsetHeight))

  const vTop = visit.offsetTop - vh
  const maxScroll = document.documentElement.scrollHeight - vh
  const v = clamp01((y - vTop) / Math.max(1, maxScroll - vTop))

  if (v > 0) story.s = 5 + v
  else if (y > welcome.offsetTop + welcome.offsetHeight) story.s = 2 + clamp01((y - (welcome.offsetTop + welcome.offsetHeight)) / vh)
  else if (w > 0) story.s = 1 + w
  else story.s = h
}
