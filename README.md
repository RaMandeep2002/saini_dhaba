# Saini Dhaba — website

An immersive, scroll-driven 3D site for **Saini Dhaba**, a highway-style Punjabi dhaba in Daun, Mohali.
The visitor drives up the highway in a painted truck, pulls into the dhaba as the neon sign flickers on,
walks inside, spins a lazy susan of signature dishes, browses the full menu, then pulls back out onto the highway.

**Stack:** React 18 + Vite + TypeScript · Tailwind CSS · Three.js via React Three Fiber + drei ·
`@react-three/postprocessing` (bloom) · GSAP ScrollTrigger + Lenis smooth scroll · Framer Motion · Zustand.

Every 3D model is built from primitives and canvas-painted textures. There are no external models, images
or audio files: the ambient sound and the truck horn are synthesized with WebAudio.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build on http://localhost:4173
```

Requires Node 18+.

### Handy URL flags (for testing)

| Flag | Effect |
| --- | --- |
| `?tier=high` | Full 3D: bloom, headlight spotlight, dense fields, ember sparkles |
| `?tier=low` | Lighter 3D, the default on phones and low-core / low-memory devices |
| `?tier=static` | 2.5D parallax illustration, the default with `prefers-reduced-motion` or no WebGL |

### Truck controls

| Key | Action |
| --- | --- |
| **W** (hold) | Drive forward (scrolls down) |
| **S** (hold) | Reverse (scrolls up) |
| **H** | Horn |
| **M** | Highway bhangra music on/off |

The same controls are on the on-screen pad (bottom-left on desktop, above the dock on phones).
The music is an original tune synthesized in `src/lib/audio.ts` (`startMusic` / `stopMusic`).

---

## Editing content

| What | Where |
| --- | --- |
| **Menu** (items, prices, descriptions, Chef's Special flags) | `src/data/menu.ts` |
| Business info (phone, WhatsApp, address, hours, socials, order link) | `src/data/site.ts` |
| Reviews (currently **placeholders**) | `src/data/reviews.ts` |
| SEO: title, description, Open Graph, JSON-LD | `index.html` |

- **Menu:** each line is `veg('Name', price, 'description', { serving?, special? })` or `nonveg(...)`.
  Categories, tabs, search, filters, the chalkboard and the cart all update automatically.
- **Order Online:** set `orderOnlineUrl` in `site.ts` to a Zomato/Swiggy/own link. While it's empty,
  "Order Online" takes visitors to the menu, where **Add to plate** builds an order sent over WhatsApp.
- **WhatsApp:** orders and "Reserve a Table" go to `site.whatsapp` (currently `919041956608`).
  Confirm that number is on WhatsApp, or change it.
- **Reviews:** replace the placeholder cards with real Google reviews (with permission) and set
  `placeholder: false` to remove the badge.

### Before going live, check these

1. The site is live at `https://sainidhaba.vercel.app/`. If you add a custom domain, update it in `index.html` (canonical, `og:url`, `og:image`, JSON-LD).
2. **Opening time:** only the closing time (11:30 PM) was provided. JSON-LD has `"opens": "07:00"` as a
   placeholder, so set the real time in `index.html`.
3. Update the social links in `site.ts` (they currently point to the generic Instagram/Facebook home pages).
4. `public/og-image.png` is a render of the arrival scene. Swap in a real photo if you prefer.

---

## Project structure

```
src/
  data/            menu.ts · site.ts · reviews.ts   ← all editable content
  three/           3D scene (R3F)
    Experience.tsx   Canvas, lights, fog, bloom; pauses when covered
    Rig.tsx          scroll → truck drive + camera path (arrive → walk in → pull back)
    World.tsx        sky shader, stars, road, instanced mustard fields & trees
    Dhaba.tsx        building, counter, tables, fan, tandoor, charpais, string lights
    NeonSign.tsx     letter-by-letter neon ignition with flicker
    Truck.tsx        hand-painted goods truck (canvas truck-art texture)
    Effects.tsx      steam/smoke sprites, embers, flickering fire light
    textures.ts      procedural canvas textures (truck art, charpai weave, sign, menu board)
    dishes/          lazy-susan canvas + six primitive-built dishes
  components/
    sections/        Hero · Welcome · Dishes · Menu · Reviews · Visit
    menu/            Chalkboard (3D CSS intro) · MenuCard (tilt card)
    Loader · Nav · Stage · ParallaxFallback · CartDrawer · MobileDock · Footer
  lib/             story.ts (shared scroll value) · audio.ts · tier.ts · scroll.ts
  store/           app + cart (Zustand, cart persisted to localStorage)
```

### How the "film" works

`lib/story.ts` turns the page scroll into a single number, `story.s`:
`0→1` hero drive-in, `1→2` walk inside, `2→5` content sections (3D paused), `5→6` pull back to the highway.
`three/Rig.tsx` reads it every frame and moves the truck and camera along Catmull-Rom splines, with damping.
`NeonSign` lights each letter as the hero progresses. No React re-renders happen per frame.

### Performance

- three.js / R3F / postprocessing are split into lazy chunks. The first load is about 165 KB of gzipped JS,
  and the 3D chunks (about 290 KB gzipped) load only when a 3D tier is in use.
- Instanced meshes for crops, trees, road dashes and bulbs keep draw calls low. Textures are small
  procedural canvases.
- The main canvas stops rendering (`frameloop="never"`) while the opaque dishes, menu and review sections
  cover it. The lazy-susan canvas only renders while on screen.
- Device tiering (`lib/tier.ts`) lowers DPR, crop count, stars and sparkles, and drops bloom on weaker devices.
  If the GPU drops the WebGL context, the site switches to the 2.5D fallback.

### Accessibility

- A "Skip to menu" link appears on first Tab, and the hero has a visible "Skip intro → Menu" button.
- Keyboard: the dish carousel takes ←/→, menu filters are radio buttons, the category tabs are buttons,
  and the cart drawer traps focus and closes on Esc.
- `prefers-reduced-motion` turns off smooth scroll, 3D camera motion and animations, and shows the static illustration.
- Veg/non-veg markers have text labels, and the decorative 3D/SVG is `aria-hidden`.

---

## Deploy

### Vercel
1. Push the repo to GitHub, then **Add New → Project** on vercel.com and import it.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. Deploy. `vercel.json` adds long-term caching for hashed assets.

CLI alternative: `npm i -g vercel && vercel --prod`.

### Netlify
1. **Add new site → Import an existing project**, then pick the repo.
2. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).

CLI alternative: `npm i -g netlify-cli && netlify deploy --build --prod`.

After deploying, update the domain in `index.html` (see the checklist above) and redeploy.
