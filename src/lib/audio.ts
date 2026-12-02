/**
 * Tiny synthesized soundscape — no audio files to download.
 *   highway hum  → filtered brown noise
 *   dhaba chatter → band-passed noise with random "voice" envelopes
 *   tawa sizzle  → high-passed noise with crackle bursts
 *   horn         → two detuned saw oscillators ("pom-pom")
 *   music        → original bhangra loop (dhol, chimta, tumbi, drone)
 * Drop real recordings in later if you like; the public API stays the same.
 */

let ctx: AudioContext | null = null
let master: GainNode | null = null
let highwayGain: GainNode | null = null
let chatterGain: GainNode | null = null
let sizzleGain: GainNode | null = null
let timers: number[] = []
let running = false

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AC()
  }
  return ctx
}

function noiseBuffer(c: AudioContext, brown = false) {
  const len = c.sampleRate * 2
  const buf = c.createBuffer(1, len, c.sampleRate)
  const d = buf.getChannelData(0)
  let last = 0
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1
    if (brown) {
      last = (last + 0.02 * white) / 1.02
      d[i] = last * 3.5
    } else d[i] = white
  }
  return buf
}

function loopNoise(c: AudioContext, brown: boolean) {
  const src = c.createBufferSource()
  src.buffer = noiseBuffer(c, brown)
  src.loop = true
  src.start()
  return src
}

export function startAmbient() {
  const c = getCtx()
  void c.resume()
  if (running) return
  running = true

  master = c.createGain()
  master.gain.value = 0
  master.gain.linearRampToValueAtTime(0.6, c.currentTime + 1.2)
  master.connect(c.destination)

  // Highway hum
  highwayGain = c.createGain()
  highwayGain.gain.value = 0.5
  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 260
  loopNoise(c, true).connect(lp).connect(highwayGain).connect(master)

  // Chatter: 4 overlapping "voices"
  chatterGain = c.createGain()
  chatterGain.gain.value = 0
  chatterGain.connect(master)
  for (let v = 0; v < 4; v++) {
    const bp = c.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 450 + v * 260
    bp.Q.value = 4
    const env = c.createGain()
    env.gain.value = 0
    loopNoise(c, false).connect(bp).connect(env).connect(chatterGain)
    const tick = () => {
      const t = c.currentTime
      env.gain.setTargetAtTime(Math.random() < 0.55 ? 0.05 + Math.random() * 0.12 : 0, t, 0.05)
      bp.frequency.setTargetAtTime(380 + v * 240 + Math.random() * 220, t, 0.08)
    }
    timers.push(window.setInterval(tick, 120 + v * 37))
  }

  // Sizzle
  sizzleGain = c.createGain()
  sizzleGain.gain.value = 0
  sizzleGain.connect(master)
  const hp = c.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 3800
  const crackle = c.createGain()
  crackle.gain.value = 0.05
  loopNoise(c, false).connect(hp).connect(crackle).connect(sizzleGain)
  timers.push(
    window.setInterval(() => {
      const t = c.currentTime
      crackle.gain.setValueAtTime(0.05 + Math.random() * 0.25, t)
      crackle.gain.setTargetAtTime(0.05, t + 0.01, 0.03)
    }, 90),
  )
}

/** 0 = out on the highway, 1 = sitting inside the dhaba. */
export function setAmbientMix(dhaba: number) {
  if (!ctx || !highwayGain || !chatterGain || !sizzleGain) return
  const t = ctx.currentTime
  const m = Math.min(1, Math.max(0, dhaba))
  highwayGain.gain.setTargetAtTime(0.55 * (1 - m) + 0.08, t, 0.3)
  chatterGain.gain.setTargetAtTime(0.9 * m, t, 0.3)
  sizzleGain.gain.setTargetAtTime(0.35 * m, t, 0.3)
}

export function stopAmbient() {
  if (!ctx || !master || !running) return
  const c = ctx
  const m = master
  m.gain.setTargetAtTime(0, c.currentTime, 0.25)
  timers.forEach(clearInterval)
  timers = []
  running = false
  window.setTimeout(() => m.disconnect(), 1200)
}

/** "Horn OK Please" — classic two-tone truck horn. */
export function honk() {
  const c = getCtx()
  void c.resume()
  const out = c.createGain()
  out.gain.value = 0.0001
  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.value = 1800
  out.connect(c.destination)
  lp.connect(out)
  const notes: [number, number, number][] = [
    [0, 0.16, 1],
    [0.22, 0.16, 1],
    [0.46, 0.5, 1.26],
  ]
  for (const [start, dur, ratio] of notes) {
    for (const f of [311 * ratio, 392 * ratio]) {
      const o = c.createOscillator()
      o.type = 'sawtooth'
      o.frequency.value = f
      const g = c.createGain()
      const t0 = c.currentTime + start
      g.gain.setValueAtTime(0, t0)
      g.gain.linearRampToValueAtTime(0.12, t0 + 0.02)
      g.gain.setValueAtTime(0.12, t0 + dur - 0.03)
      g.gain.linearRampToValueAtTime(0, t0 + dur)
      o.connect(g).connect(lp)
      o.start(t0)
      o.stop(t0 + dur + 0.05)
    }
  }
  out.gain.setValueAtTime(1, c.currentTime)
}

/* ------------------------------------------------------------------ */
/*  Highway bhangra — an original synthesized truck-cab tune.          */
/*  Dhol (dagga + tilli), chimta, tumbi riff and a harmonium drone.    */
/* ------------------------------------------------------------------ */

const BPM = 104
const STEP = 60 / BPM / 4 // 16th note
const SA = 293.66 // D4 as "Sa"
// semitone offsets from Sa: Sa Re Ga Ma Pa Dha Ni Sa'
const SCALE = [0, 2, 4, 5, 7, 9, 10, 12]
// 32-step tumbi riff (scale degrees, -1 = rest, +8 = upper octave)
const RIFF = [
  4, -1, 4, 5, 4, -1, 2, -1, 3, 2, 1, -1, 0, -1, -1, -1,
  4, -1, 4, 5, 7, -1, 6, 5, 4, -1, 2, 3, 2, 1, 0, -1,
  7, -1, 7, -1, 6, 5, 4, -1, 5, 4, 3, 2, 4, -1, -1, -1,
  2, 2, 3, 4, 5, -1, 4, 3, 2, -1, 1, -1, 0, -1, -1, -1,
]
const DAGGA = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0]
const TILLI = [0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1]
const CHIMTA = [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1]

let musicGain: GainNode | null = null
let musicTimer = 0
let musicNoise: AudioBuffer | null = null
let nextStepTime = 0
let stepIdx = 0
let droneNodes: OscillatorNode[] = []

const hz = (deg: number) => SA * Math.pow(2, (SCALE[deg % 8] + 12 * Math.floor(deg / 8)) / 12)

function dagga(c: AudioContext, out: AudioNode, t: number, accent: boolean) {
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = 'sine'
  o.frequency.setValueAtTime(accent ? 120 : 105, t)
  o.frequency.exponentialRampToValueAtTime(48, t + 0.18)
  g.gain.setValueAtTime(accent ? 0.9 : 0.6, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.32)
  o.connect(g).connect(out)
  o.start(t)
  o.stop(t + 0.35)
}

function noiseHit(c: AudioContext, out: AudioNode, t: number, freq: number, q: number, vol: number, len: number) {
  const src = c.createBufferSource()
  src.buffer = musicNoise
  const bp = c.createBiquadFilter()
  bp.type = 'bandpass'
  bp.frequency.value = freq
  bp.Q.value = q
  const g = c.createGain()
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + len)
  src.connect(bp).connect(g).connect(out)
  src.start(t, Math.random())
  src.stop(t + len + 0.02)
}

function tilli(c: AudioContext, out: AudioNode, t: number) {
  noiseHit(c, out, t, 2600, 1.2, 0.35, 0.08)
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = 'triangle'
  o.frequency.setValueAtTime(420, t)
  o.frequency.exponentialRampToValueAtTime(300, t + 0.06)
  g.gain.setValueAtTime(0.18, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.08)
  o.connect(g).connect(out)
  o.start(t)
  o.stop(t + 0.1)
}

function tumbi(c: AudioContext, out: AudioNode, t: number, freq: number) {
  // bright plucked string: saw + square through a closing low-pass
  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.Q.value = 6
  lp.frequency.setValueAtTime(5200, t)
  lp.frequency.exponentialRampToValueAtTime(900, t + 0.22)
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(0.16, t + 0.004)
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.3)
  for (const [type, mul] of [['sawtooth', 1], ['square', 2.003]] as const) {
    const o = c.createOscillator()
    o.type = type
    o.frequency.setValueAtTime(freq * mul * 1.02, t)
    o.frequency.exponentialRampToValueAtTime(freq * mul, t + 0.03) // little pitch "twang"
    o.connect(lp)
    o.start(t)
    o.stop(t + 0.32)
  }
  lp.connect(g).connect(out)
}

function scheduleStep(c: AudioContext, out: AudioNode, i: number, t: number) {
  const s = i % 16
  // slight bhangra swing on the off 16ths
  const tt = s % 2 === 1 ? t + STEP * 0.12 : t
  if (DAGGA[s]) dagga(c, out, tt, s === 0 || s === 8)
  if (TILLI[s]) tilli(c, out, tt)
  if (CHIMTA[s]) noiseHit(c, out, tt, 7000, 3, 0.12, 0.05)
  const deg = RIFF[i % RIFF.length]
  if (deg >= 0) tumbi(c, out, tt, hz(deg) * 2)
}

export function isMusicOn() {
  return !!musicGain
}

export function startMusic() {
  const c = getCtx()
  void c.resume()
  if (musicGain) return
  musicNoise ??= noiseBuffer(c)
  musicGain = c.createGain()
  musicGain.gain.value = 0
  musicGain.gain.linearRampToValueAtTime(0.5, c.currentTime + 0.8)
  musicGain.connect(c.destination)

  // harmonium-ish drone on Sa + Pa
  const dlp = c.createBiquadFilter()
  dlp.type = 'lowpass'
  dlp.frequency.value = 700
  const dg = c.createGain()
  dg.gain.value = 0.035
  dlp.connect(dg).connect(musicGain)
  droneNodes = [SA / 2, (SA / 2) * 1.5, SA / 2 + 0.7].map((f) => {
    const o = c.createOscillator()
    o.type = 'sawtooth'
    o.frequency.value = f
    o.connect(dlp)
    o.start()
    return o
  })

  const out = musicGain
  nextStepTime = c.currentTime + 0.1
  stepIdx = 0
  musicTimer = window.setInterval(() => {
    while (nextStepTime < c.currentTime + 0.12) {
      scheduleStep(c, out, stepIdx, nextStepTime)
      nextStepTime += STEP
      stepIdx++
    }
  }, 25)
}

export function stopMusic() {
  if (!ctx || !musicGain) return
  const g = musicGain
  const drones = droneNodes
  window.clearInterval(musicTimer)
  g.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
  musicGain = null
  droneNodes = []
  window.setTimeout(() => {
    drones.forEach((o) => o.stop())
    g.disconnect()
  }, 900)
}
