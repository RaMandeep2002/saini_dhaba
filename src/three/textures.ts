import * as THREE from 'three'

const cache = new Map<string, THREE.Texture>()

function make(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, srgb = true) {
  const hit = cache.get(key)
  if (hit) return hit
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  draw(g)
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  cache.set(key, t)
  return t
}

function flower(g: CanvasRenderingContext2D, x: number, y: number, r: number, petal: string, center: string) {
  g.fillStyle = petal
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    g.beginPath()
    g.ellipse(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.45, r * 0.25, a, 0, Math.PI * 2)
    g.fill()
  }
  g.fillStyle = center
  g.beginPath()
  g.arc(x, y, r * 0.28, 0, Math.PI * 2)
  g.fill()
}

function chevrons(g: CanvasRenderingContext2D, y: number, h: number, w: number, a: string, b: string) {
  const step = h
  for (let x = -step; x < w + step; x += step) {
    g.fillStyle = (x / step) % 2 === 0 ? a : b
    g.beginPath()
    g.moveTo(x, y)
    g.lineTo(x + step / 2, y + h)
    g.lineTo(x + step, y)
    g.closePath()
    g.fill()
    g.fillStyle = (x / step) % 2 === 0 ? b : a
    g.beginPath()
    g.moveTo(x + step / 2, y + h)
    g.lineTo(x + step, y)
    g.lineTo(x + step * 1.5, y + h)
    g.closePath()
    g.fill()
  }
}

/** Painted truck side panel: chevrons, florals and "HORN OK PLEASE". */
export function truckArtTexture(variant: 0 | 1 = 0) {
  const base = variant === 0 ? '#1f6f8b' : '#7A1F2B'
  const accent = variant === 0 ? '#F2B705' : '#7C9A2E'
  return make(`truck-${variant}`, 1024, 512, (g) => {
    g.fillStyle = base
    g.fillRect(0, 0, 1024, 512)
    chevrons(g, 0, 40, 1024, accent, '#E8662A')
    chevrons(g, 472, 40, 1024, '#E8662A', accent)
    g.strokeStyle = '#F6EAD7'
    g.lineWidth = 6
    g.strokeRect(24, 60, 976, 392)
    // floral medallions
    for (let i = 0; i < 5; i++) {
      const x = 110 + i * 200
      g.fillStyle = 'rgba(0,0,0,.18)'
      g.beginPath()
      g.arc(x, 170, 62, 0, Math.PI * 2)
      g.fill()
      flower(g, x, 170, 70, i % 2 ? '#E8662A' : accent, '#F6EAD7')
      flower(g, x, 170, 34, '#F6EAD7', '#7A1F2B')
    }
    g.fillStyle = '#F6EAD7'
    g.font = 'bold 88px "Yatra One", Georgia, serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.shadowColor = 'rgba(0,0,0,.6)'
    g.shadowOffsetY = 4
    g.fillText(variant === 0 ? 'HORN OK PLEASE' : 'SAINI ROADWAYS', 512, 340)
    g.shadowColor = 'transparent'
    g.font = 'bold 34px "Manrope Variable", sans-serif'
    g.fillStyle = accent
    g.fillText(variant === 0 ? '★ USE DIPPER AT NIGHT ★' : '★ BURI NAZAR WALE TERA MUNH KALA ★', 512, 412)
  })
}

/** Woven rope pattern for charpais. */
export function charpaiTexture() {
  const t = make('charpai', 128, 128, (g) => {
    g.fillStyle = '#b8894a'
    g.fillRect(0, 0, 128, 128)
    const cols = ['#d9b36c', '#7A1F2B', '#F2B705', '#d9b36c']
    for (let i = 0; i < 16; i++) {
      g.strokeStyle = cols[i % cols.length]
      g.lineWidth = 5
      g.beginPath()
      g.moveTo(i * 16 - 64, 0)
      g.lineTo(i * 16 + 64, 128)
      g.stroke()
      g.strokeStyle = 'rgba(60,30,10,.55)'
      g.lineWidth = 3
      g.beginPath()
      g.moveTo(i * 16 + 64, 0)
      g.lineTo(i * 16 - 64, 128)
      g.stroke()
    }
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(3, 2)
  return t
}


/** Soft radial sprite used for steam, smoke and glow. */
export function softDotTexture() {
  return make(
    'softdot',
    64,
    64,
    (g) => {
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      grd.addColorStop(0, 'rgba(255,255,255,1)')
      grd.addColorStop(0.4, 'rgba(255,255,255,.45)')
      grd.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = grd
      g.fillRect(0, 0, 64, 64)
    },
    false,
  )
}

/** Menu board painted on the back wall. */
export function wallMenuTexture() {
  return make('wallmenu', 512, 512, (g) => {
    g.fillStyle = '#1c2a22'
    g.fillRect(0, 0, 512, 512)
    g.strokeStyle = '#b8894a'
    g.lineWidth = 18
    g.strokeRect(9, 9, 494, 494)
    g.fillStyle = '#F2B705'
    g.font = '54px "Yatra One", serif'
    g.textAlign = 'center'
    g.fillText('MENU', 256, 90)
    g.font = '30px "Manrope Variable", sans-serif'
    g.fillStyle = '#F6EAD7'
    const rows = ['Aloo Parantha  100', 'Paneer Tikka  350', 'Dal Makhani  280', 'Butter Chicken  450', 'Saini Thali  349', 'Chai  24']
    rows.forEach((r, i) => g.fillText(r, 256, 160 + i * 56))
  })
}

/* ───────────── the real storefront (Daun, Mohali) ───────────── */

export const SIGN_RED = '#c8102e'
const SIGN_FONT = '"Baloo Paaji 2", "Arial Black", Arial, sans-serif'

/** Board aspect & big-letter layout shared by the board face and the lit-letter overlay. */
export const SAINI_BOARD = { w: 2048, h: 320, word: 'SAINI DHABA', size: 190, y: 150 }

/** Centre x / width (canvas px) of each big letter on the SAINI DHABA board. */
export function sainiLetterLayout() {
  const c = document.createElement('canvas').getContext('2d')!
  c.font = `800 ${SAINI_BOARD.size}px ${SIGN_FONT}`
  const track = 14
  const chars = SAINI_BOARD.word.split('')
  const widths = chars.map((ch) => c.measureText(ch).width)
  const total = widths.reduce((a, b) => a + b, 0) + track * (chars.length - 1)
  let x = (SAINI_BOARD.w - total) / 2
  return chars.map((ch, i) => {
    const out = { ch, cx: x + widths[i] / 2, w: widths[i] }
    x += widths[i] + track
    return out
  })
}

function drawSainiWord(g: CanvasRenderingContext2D, color: string) {
  g.fillStyle = color
  g.font = `800 ${SAINI_BOARD.size}px ${SIGN_FONT}`
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  sainiLetterLayout().forEach((l) => g.fillText(l.ch, l.cx, SAINI_BOARD.y))
}

/** The white backlit "SAINI DHABA · Breakfast Lunch Dinner" board, letters unlit. */
export function sainiBoardTexture(phone: string) {
  const { w, h } = SAINI_BOARD
  return make('saini-board', w, h, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, h)
    grd.addColorStop(0, '#ffffff')
    grd.addColorStop(1, '#eceae4')
    g.fillStyle = grd
    g.fillRect(0, 0, w, h)
    g.strokeStyle = '#d8d6d0'
    g.lineWidth = 8
    g.strokeRect(4, 4, w - 8, h - 8)
    g.fillStyle = SIGN_RED
    g.font = `700 38px ${SIGN_FONT}`
    g.textBaseline = 'top'
    g.textAlign = 'left'
    g.fillText('S. 1982', 30, 14)
    g.textAlign = 'right'
    g.fillText(phone, w - 30, 14)
    drawSainiWord(g, '#7d1426')
    g.font = `800 64px ${SIGN_FONT}`
    g.textBaseline = 'middle'
    g.fillStyle = SIGN_RED
    g.textAlign = 'left'
    g.fillText('BREAKFAST', 40, 276)
    g.textAlign = 'center'
    g.fillText('LUNCH', w / 2 + 60, 276)
    g.textAlign = 'right'
    g.fillText('DINNER', w - 40, 276)
  })
}

/** Just the big letters, on transparent, for the lit overlay planes. */
export function sainiLitTexture() {
  return make('saini-lit', SAINI_BOARD.w, SAINI_BOARD.h, (g) => {
    g.shadowColor = '#ff2a3a'
    g.shadowBlur = 10
    drawSainiWord(g, '#ff3344')
  })
}

/** The motel band above the dhaba. */
export function motelBoardTexture() {
  return make('motel-board', 1536, 300, (g) => {
    g.fillStyle = '#f7f6f2'
    g.fillRect(0, 0, 1536, 300)
    g.fillStyle = SIGN_RED
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `800 150px ${SIGN_FONT}`
    g.fillText('VIKRAM MOTEL', 768, 120)
    g.font = `800 78px ${SIGN_FONT}`
    g.fillText('AC / NON AC  ROOMS', 768, 238)
  })
}

/** Grey interlocking zig-zag pavers of the forecourt. */
export function paverTexture() {
  const t = make('pavers', 256, 256, (g) => {
    g.fillStyle = '#5d5c5a'
    g.fillRect(0, 0, 256, 256)
    const r = (n: number) => (Math.sin(n * 12.9898) * 43758.5453) % 1
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 4; col++) {
        const x = col * 64 + (row % 2) * 32
        const y = row * 32
        const v = 128 + Math.floor(Math.abs(r(row * 9 + col)) * 26)
        g.fillStyle = `rgb(${v},${v - 2},${v - 6})`
        // dog-bone / zig-zag paver outline
        g.beginPath()
        g.moveTo(x + 3, y + 3)
        g.lineTo(x + 20, y + 3)
        g.lineTo(x + 32, y + 8)
        g.lineTo(x + 44, y + 3)
        g.lineTo(x + 61, y + 3)
        g.lineTo(x + 61, y + 29)
        g.lineTo(x + 44, y + 29)
        g.lineTo(x + 32, y + 24)
        g.lineTo(x + 20, y + 29)
        g.lineTo(x + 3, y + 29)
        g.closePath()
        g.fill()
        if (x + 64 > 256) {
          g.save()
          g.translate(-256, 0)
          g.fill()
          g.restore()
        }
      }
    }
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/** White-washed brick boundary wall, slightly pink with grime at the foot. */
export function brickTexture() {
  const t = make('bricks', 256, 256, (g) => {
    g.fillStyle = '#b9aeb0'
    g.fillRect(0, 0, 256, 256)
    for (let row = 0; row < 16; row++) {
      for (let col = -1; col < 5; col++) {
        const x = col * 64 + (row % 2) * 32
        const y = row * 16
        const v = 222 + ((row * 7 + col * 13) % 5) * 5
        g.fillStyle = `rgb(${v},${v - 10},${v - 6})`
        g.fillRect(x + 2, y + 2, 60, 12)
      }
    }
    const grime = g.createLinearGradient(0, 180, 0, 256)
    grime.addColorStop(0, 'rgba(70,60,55,0)')
    grime.addColorStop(1, 'rgba(70,60,55,.35)')
    g.fillStyle = grime
    g.fillRect(0, 0, 256, 256)
  })
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  return t
}

/** Yellow roadside hoarding with taxi cars, as on the boundary wall. */
export function hoardingTexture() {
  return make('hoarding', 512, 192, (g) => {
    g.fillStyle = '#f2a900'
    g.fillRect(0, 0, 512, 192)
    g.strokeStyle = '#1b1b1b'
    g.lineWidth = 10
    g.strokeRect(5, 5, 502, 182)
    const car = (x: number, y: number, s: number, col: string) => {
      g.fillStyle = col
      g.beginPath()
      g.roundRect(x, y + 22 * s, 120 * s, 34 * s, 8 * s)
      g.fill()
      g.beginPath()
      g.roundRect(x + 18 * s, y, 74 * s, 30 * s, 8 * s)
      g.fill()
      g.fillStyle = '#9fc3d6'
      g.fillRect(x + 26 * s, y + 6 * s, 26 * s, 18 * s)
      g.fillRect(x + 58 * s, y + 6 * s, 26 * s, 18 * s)
      g.fillStyle = '#111'
      g.beginPath()
      g.arc(x + 28 * s, y + 58 * s, 12 * s, 0, Math.PI * 2)
      g.arc(x + 94 * s, y + 58 * s, 12 * s, 0, Math.PI * 2)
      g.fill()
    }
    car(26, 50, 0.95, '#e6e6e6')
    car(372, 74, 0.95, '#2b2b2b')
    // shield emblem in the middle
    g.fillStyle = '#1b1b1b'
    g.beginPath()
    g.moveTo(256, 30)
    g.lineTo(316, 52)
    g.lineTo(306, 128)
    g.lineTo(256, 168)
    g.lineTo(206, 128)
    g.lineTo(196, 52)
    g.closePath()
    g.fill()
    g.strokeStyle = '#f2a900'
    g.lineWidth = 5
    g.stroke()
    car(214, 78, 0.7, '#f2a900')
  })
}

/** Purple roadside signboard by the statue. */
export function standeeTexture(phone: string) {
  return make('standee', 256, 512, (g) => {
    g.fillStyle = '#3e3768'
    g.fillRect(0, 0, 256, 512)
    g.strokeStyle = '#f4f1ea'
    g.lineWidth = 8
    g.strokeRect(12, 12, 232, 488)
    g.fillStyle = '#f4f1ea'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `800 58px ${SIGN_FONT}`
    g.fillText('SAINI', 128, 92)
    g.fillText('DHABA', 128, 152)
    g.font = '500 40px "Baloo Paaji 2", sans-serif'
    g.fillText('ਸੈਣੀ ਢਾਬਾ', 128, 222)
    g.fillRect(48, 262, 160, 3)
    g.font = `700 28px ${SIGN_FONT}`
    ;['BREAKFAST', 'LUNCH', 'DINNER'].forEach((t, i) => g.fillText(t, 128, 312 + i * 40))
    g.font = `700 26px ${SIGN_FONT}`
    g.fillText(phone, 128, 452)
  })
}

/** Tall red & yellow strip sign on the building's right edge. */
export function stripSignTexture() {
  return make('strip-sign', 128, 640, (g) => {
    g.fillStyle = '#b3141f'
    g.fillRect(0, 0, 128, 640)
    g.fillStyle = '#f2b705'
    g.fillRect(0, 0, 128, 22)
    g.fillRect(0, 618, 128, 22)
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = `800 66px ${SIGN_FONT}`
    'DHABA'.split('').forEach((ch, i) => g.fillText(ch, 64, 92 + i * 112))
  })
}

/** Glass door covered in posters (right of the shopfront). */
export function posterDoorTexture() {
  return make('poster-door', 128, 384, (g) => {
    g.fillStyle = '#16191d'
    g.fillRect(0, 0, 128, 384)
    const cols = ['#e8662a', '#f2b705', '#2a6fb0', '#c8102e', '#3fa35b', '#f4f1ea']
    for (let i = 0; i < 9; i++) {
      g.fillStyle = cols[i % cols.length]
      g.globalAlpha = 0.75
      g.fillRect(10 + (i % 2) * 56, 20 + Math.floor(i / 2) * 64, 50, 56)
    }
    g.globalAlpha = 1
  })
}

/** Snack & magazine rack seen through the glass. */
export function rackTexture() {
  return make('rack', 128, 256, (g) => {
    g.fillStyle = '#2b2b2e'
    g.fillRect(0, 0, 128, 256)
    const cols = ['#e8662a', '#f2b705', '#2a6fb0', '#c8102e', '#3fa35b', '#8e44ad', '#f4f1ea']
    for (let row = 0; row < 6; row++) {
      g.fillStyle = '#9aa0a6'
      g.fillRect(0, row * 42 + 38, 128, 4)
      for (let c = 0; c < 5; c++) {
        g.fillStyle = cols[(row * 3 + c) % cols.length]
        g.fillRect(6 + c * 24, row * 42 + 8, 20, 30)
      }
    }
  })
}
