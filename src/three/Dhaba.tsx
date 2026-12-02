import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import NeonSign from './NeonSign'
import { Puffs } from './Effects'
import { site } from '../data/site'
import {
  brickTexture,
  hoardingTexture,
  motelBoardTexture,
  paverTexture,
  posterDoorTexture,
  rackTexture,
  standeeTexture,
  stripSignTexture,
  wallMenuTexture,
} from './textures'

/*
 * Saini Dhaba, Daun (Mohali), modelled on the street view of the real place.
 * Local frame: the shopfront faces +Z, the road is at z ≈ 13.3, and +X is to the right
 * as seen from the road.
 *
 *   left boundary wall (x = -6.3)   paved forecourt   statue · standee · pole (x ≈ 5–7)
 *   ground floor: glass shopfront under a canopy, SAINI DHABA lightbox above it
 *   first floor:  glazed motel floor, VIKRAM MOTEL band on top, billboard + tower behind
 */

const W = 12 // building width
const HALF = W / 2
const FRONT = 6 // façade plane
const ROAD = 13.2 // forecourt edge
const GF = 3.6 // top of the ground-floor glazing
const ROOF = 10.4

const steel = { color: '#d7dbe0', metalness: 0.95, roughness: 0.22 } as const
const facade = { color: '#ecebe6', roughness: 0.85 } as const
const PHONE = site.phoneDisplay.replace(/^0/, '').replace(' ', '-')

/* ───────────────────────── props ───────────────────────── */

function SteelGlass({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position}>
      <cylinderGeometry args={[0.055, 0.045, 0.15, 12, 1, true]} />
      <meshStandardMaterial {...steel} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Kettle(props: JSX.IntrinsicElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.16, 0.2, 0.34, 18]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <coneGeometry args={[0.16, 0.1, 18]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0.24, 0.24, 0]} rotation-z={-0.9}>
        <cylinderGeometry args={[0.025, 0.04, 0.26, 8]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <Puffs position={[0.32, 0.36, 0]} count={7} height={0.9} spread={0.08} size={0.28} speed={0.35} opacity={0.4} />
    </group>
  )
}

function Table(props: JSX.IntrinsicElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[1.6, 0.05, 0.85]} />
        <meshStandardMaterial color="#6e4426" roughness={0.5} />
      </mesh>
      {[
        [0.7, 0.35],
        [-0.7, 0.35],
        [0.7, -0.35],
        [-0.7, -0.35],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.38, z]}>
          <boxGeometry args={[0.05, 0.76, 0.05]} />
          <meshStandardMaterial color="#222" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* chairs */}
      {[-0.42, 0.42].flatMap((x) =>
        [0.72, -0.72].map((z) => (
          <group key={`${x}${z}`} position={[x, 0, z]}>
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.44, 0.05, 0.42]} />
              <meshStandardMaterial color="#7A1F2B" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.72, z > 0 ? 0.2 : -0.2]}>
              <boxGeometry args={[0.44, 0.5, 0.04]} />
              <meshStandardMaterial color="#7A1F2B" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <boxGeometry args={[0.36, 0.44, 0.36]} />
              <meshStandardMaterial color="#1d1d1d" wireframe />
            </mesh>
          </group>
        )),
      )}
      <SteelGlass position={[-0.45, 0.88, 0.15]} />
      <SteelGlass position={[0.4, 0.88, -0.2]} />
      <mesh position={[0, 0.815, 0]}>
        <cylinderGeometry args={[0.26, 0.24, 0.02, 20]} />
        <meshStandardMaterial {...steel} />
      </mesh>
    </group>
  )
}

function Fan(props: JSX.IntrinsicElements['group']) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 6
  })
  return (
    <group {...props}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 6]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <group ref={ref}>
        <mesh>
          <cylinderGeometry args={[0.12, 0.12, 0.1, 12]} />
          <meshStandardMaterial color="#e6e1d6" />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation-y={(i / 3) * Math.PI * 2}>
            <boxGeometry args={[0.16, 0.015, 1.4]} />
            <meshStandardMaterial color="#e6e1d6" />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/** Fibreglass bhangra dancer at the forecourt edge: saffron turban & lacha, red jacket, arm raised. */
function BhangraStatue(props: JSX.IntrinsicElements['group']) {
  const skin = '#c98a5a'
  return (
    <group {...props}>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.8, 0.3, 0.8]} />
        <meshStandardMaterial color="#8d8a85" roughness={1} />
      </mesh>
      {/* jutti */}
      {[-0.12, 0.12].map((x) => (
        <mesh key={x} position={[x, 0.36, 0.06]}>
          <boxGeometry args={[0.13, 0.1, 0.3]} />
          <meshStandardMaterial color="#b8860b" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
      {/* lacha (flared saffron wrap) */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.24, 0.42, 1.15, 16]} />
        <meshStandardMaterial color="#f0a81c" roughness={0.55} />
      </mesh>
      {/* kurta skirt */}
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.38, 16]} />
        <meshStandardMaterial color="#f3ede2" roughness={0.6} />
      </mesh>
      {/* jacket */}
      <mesh position={[0, 2.0, 0]}>
        <cylinderGeometry args={[0.29, 0.26, 0.5, 16]} />
        <meshStandardMaterial color="#b0243a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 2.0, 0.27]}>
        <boxGeometry args={[0.08, 0.5, 0.02]} />
        <meshStandardMaterial color="#f2c14e" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* head, beard, turban + fan */}
      <mesh position={[0, 2.43, 0]}>
        <sphereGeometry args={[0.15, 16, 12]} />
        <meshStandardMaterial color={skin} roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.35, 0.06]} scale={[1, 0.9, 0.8]}>
        <sphereGeometry args={[0.13, 12, 10, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55]} />
        <meshStandardMaterial color="#1c1410" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.57, -0.02]} scale={[1.15, 0.85, 1.15]}>
        <sphereGeometry args={[0.16, 16, 12]} />
        <meshStandardMaterial color="#ee8f12" roughness={0.5} />
      </mesh>
      <mesh position={[0.06, 2.8, -0.04]} rotation-z={-0.35}>
        <cylinderGeometry args={[0.14, 0.02, 0.32, 3, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#ee8f12" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* raised right arm */}
      <group position={[0.3, 2.18, 0]} rotation-z={-0.45}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.07, 0.08, 0.6, 10]} />
          <meshStandardMaterial color="#f3ede2" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.66, 0]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>
      {/* left arm, bent forward */}
      <group position={[-0.3, 2.15, 0]} rotation={[-0.9, 0, 0.3]}>
        <mesh position={[0, -0.28, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.56, 10]} />
          <meshStandardMaterial color="#f3ede2" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.07, 10, 8]} />
          <meshStandardMaterial color={skin} />
        </mesh>
      </group>
    </group>
  )
}

/** Small doll statue in a phulkari suit, just inside the glass. */
function DollStatue(props: JSX.IntrinsicElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.25, 0.28, 0.2, 16]} />
        <meshStandardMaterial color="#4b4038" />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.14, 0.3, 0.9, 16]} />
        <meshStandardMaterial color="#e2a21c" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.35, 12]} />
        <meshStandardMaterial color="#c0392b" roughness={0.6} />
      </mesh>
      <mesh position={[0, 1.55, 0]}>
        <sphereGeometry args={[0.12, 14, 10]} />
        <meshStandardMaterial color="#c98a5a" />
      </mesh>
      <mesh position={[0, 1.6, -0.04]} scale={[1.05, 1, 1]}>
        <sphereGeometry args={[0.125, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#141010" />
      </mesh>
    </group>
  )
}

function Scooter({ color, ...props }: JSX.IntrinsicElements['group'] & { color: string }) {
  const body = { color, roughness: 0.35, metalness: 0.3 }
  return (
    <group {...props}>
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} position={[x, 0.24, 0]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.24, 0.24, 0.12, 16]} />
          <meshStandardMaterial color="#141414" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0.02, 0.33, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.36]} />
        <meshStandardMaterial {...body} />
      </mesh>
      <mesh position={[-0.42, 0.6, 0]} scale={[1, 0.75, 0.62]}>
        <sphereGeometry args={[0.42, 16, 12]} />
        <meshStandardMaterial {...body} />
      </mesh>
      <mesh position={[-0.38, 0.88, 0]}>
        <boxGeometry args={[0.72, 0.1, 0.3]} />
        <meshStandardMaterial color="#111" roughness={0.8} />
      </mesh>
      <mesh position={[0.42, 0.68, 0]} rotation-z={-0.25}>
        <boxGeometry args={[0.16, 0.8, 0.42]} />
        <meshStandardMaterial {...body} />
      </mesh>
      <mesh position={[0.56, 1.12, 0]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.025, 0.025, 0.66, 8]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0.62, 1.04, 0]}>
        <boxGeometry args={[0.12, 0.14, 0.22]} />
        <meshStandardMaterial {...body} />
      </mesh>
      <mesh position={[0.69, 1.04, 0]}>
        <boxGeometry args={[0.02, 0.08, 0.14]} />
        <meshBasicMaterial color="#d9e6ff" />
      </mesh>
    </group>
  )
}

function Swan(props: JSX.IntrinsicElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.18, 0]} scale={[1.4, 0.8, 0.9]}>
        <sphereGeometry args={[0.16, 14, 10]} />
        <meshStandardMaterial color="#f4f4f0" roughness={0.4} />
      </mesh>
      <mesh position={[0.18, 0.38, 0]} rotation-z={Math.PI / 2}>
        <torusGeometry args={[0.13, 0.035, 8, 14, Math.PI]} />
        <meshStandardMaterial color="#f4f4f0" roughness={0.4} />
      </mesh>
      <mesh position={[0.27, 0.36, 0]} rotation-z={-1.6}>
        <coneGeometry args={[0.025, 0.08, 6]} />
        <meshStandardMaterial color="#e8662a" />
      </mesh>
    </group>
  )
}

function Planter(props: JSX.IntrinsicElements['group']) {
  return (
    <group {...props}>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 0.36, 12]} />
        <meshStandardMaterial color="#efece4" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <icosahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color="#2f6b2a" roughness={1} flatShading />
      </mesh>
    </group>
  )
}

/** Lattice telecom tower behind the building, with a blinking aviation lamp. */
function Tower(props: JSX.IntrinsicElements['group']) {
  const H = 24
  const lamp = useRef<THREE.MeshBasicMaterial>(null)
  useFrame(({ clock }) => {
    if (lamp.current) lamp.current.color.setRGB(Math.sin(clock.elapsedTime * 3) > 0.2 ? 4 : 0.4, 0.1, 0.1)
  })
  const members = useMemo(() => {
    const out: { a: THREE.Vector3; b: THREE.Vector3 }[] = []
    const half = (y: number) => 1.6 - (y / H) * 1.1
    const corners = (y: number) => {
      const h = half(y)
      return [new THREE.Vector3(-h, y, -h), new THREE.Vector3(h, y, -h), new THREE.Vector3(h, y, h), new THREE.Vector3(-h, y, h)]
    }
    for (let i = 0; i < 4; i++) out.push({ a: corners(0)[i], b: corners(H)[i] })
    for (let y = 0; y < H; y += 3) {
      const lo = corners(y)
      const hi = corners(y + 3)
      for (let i = 0; i < 4; i++) {
        out.push({ a: hi[i], b: hi[(i + 1) % 4] })
        out.push({ a: lo[i], b: hi[(i + 1) % 4] })
      }
    }
    return out
  }, [])
  return (
    <group {...props}>
      {members.map(({ a, b }, i) => {
        const mid = a.clone().add(b).multiplyScalar(0.5)
        const len = a.distanceTo(b)
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())
        return (
          <mesh key={i} position={mid} quaternion={q}>
            <boxGeometry args={[0.07, len, 0.07]} />
            <meshStandardMaterial color="#6c7076" metalness={0.6} roughness={0.5} />
          </mesh>
        )
      })}
      {[0.8, -0.8].map((x, i) => (
        <mesh key={i} position={[x, H - 2, 0.6]}>
          <boxGeometry args={[0.45, 1.6, 0.18]} />
          <meshStandardMaterial color="#cfd2d6" />
        </mesh>
      ))}
      <mesh position={[0, H + 0.25, 0]}>
        <sphereGeometry args={[0.14, 10, 8]} />
        <meshBasicMaterial ref={lamp} toneMapped={false} />
      </mesh>
    </group>
  )
}

function sag(a: THREE.Vector3, b: THREE.Vector3, droop: number, n = 16) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    const p = a.clone().lerp(b, t)
    p.y -= Math.sin(t * Math.PI) * droop
    return p
  })
}

/* ───────────────────────── building ───────────────────────── */

/** Saini Dhaba as it stands today. Modelled facing +Z, placed beside the highway by the parent. */
export default function Dhaba({ high, ...props }: JSX.IntrinsicElements['group'] & { high: boolean }) {
  const pavers = useMemo(() => {
    const t = paverTexture().clone()
    t.needsUpdate = true
    t.repeat.set(W / 1.6, (ROAD - FRONT) / 1.6)
    return t
  }, [])
  const bricks = useMemo(() => {
    const t = brickTexture().clone()
    t.needsUpdate = true
    t.repeat.set((ROAD - FRONT) / 1.6, 2.6 / 1.6)
    return t
  }, [])
  const wires = useMemo(() => {
    const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    return [
      sag(v(6.9, 8.6, 12.8), v(-6.3, 6.2, 11), 0.9),
      sag(v(6.9, 8.2, 12.8), v(HALF, 7.6, FRONT + 0.2), 0.4),
      sag(v(6.9, 8.6, 12.8), v(-6.3, 4.6, 7.5), 1.1),
      sag(v(6.9, 8.9, 12.8), v(30, 8.9, 13), 0.8),
    ]
  }, [])

  return (
    <group {...props}>
      {/* ── forecourt ── */}
      <mesh rotation-x={-Math.PI / 2} position={[0.1, 0.03, (FRONT + ROAD) / 2]}>
        <planeGeometry args={[W + 0.6, ROAD - FRONT]} />
        <meshStandardMaterial map={pavers} roughness={0.95} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0.1, 0.035, ROAD - 0.35]}>
        <planeGeometry args={[W + 0.6, 0.7]} />
        <meshStandardMaterial color="#8c8a86" roughness={1} />
      </mesh>
      {/* plinth step */}
      <mesh position={[0, 0.12, FRONT - 0.2]}>
        <boxGeometry args={[W, 0.24, 0.6]} />
        <meshStandardMaterial color="#9b9892" roughness={0.9} />
      </mesh>

      {/* ── left boundary wall + hoarding ── */}
      <mesh position={[-HALF - 0.3, 1.3, (FRONT + ROAD) / 2]}>
        <boxGeometry args={[0.3, 2.6, ROAD - FRONT]} />
        <meshStandardMaterial map={bricks} roughness={1} />
      </mesh>
      <mesh position={[-HALF - 0.3, 2.66, (FRONT + ROAD) / 2]}>
        <boxGeometry args={[0.38, 0.12, ROAD - FRONT]} />
        <meshStandardMaterial color="#d8d0d2" roughness={1} />
      </mesh>
      <group position={[-HALF - 0.6, 2.7, 9.2]} rotation-y={0.75}>
        {[-1.6, 1.6].map((x) => (
          <mesh key={x} position={[x, 0.8, -0.05]}>
            <boxGeometry args={[0.08, 1.6, 0.08]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        ))}
        <mesh position={[0, 1.55, 0]}>
          <boxGeometry args={[4, 1.5, 0.08]} />
          <meshStandardMaterial color="#222" />
        </mesh>
        <mesh position={[0, 1.55, 0.045]}>
          <planeGeometry args={[3.9, 1.4]} />
          <meshStandardMaterial map={hoardingTexture()} roughness={0.7} emissive="#f2a900" emissiveIntensity={0.08} />
        </mesh>
      </group>

      {/* ── ground floor shell ── */}
      {/* side & back walls */}
      {[-HALF, HALF].map((x) => (
        <mesh key={x} position={[x, ROOF / 2, 0]}>
          <boxGeometry args={[0.3, ROOF, W]} />
          <meshStandardMaterial {...facade} />
        </mesh>
      ))}
      <mesh position={[0, ROOF / 2, -FRONT]}>
        <boxGeometry args={[W, ROOF, 0.3]} />
        <meshStandardMaterial {...facade} />
      </mesh>
      {/* floor, ceiling slab, roof */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.25, 0]}>
        <planeGeometry args={[W - 0.3, W - 0.3]} />
        <meshStandardMaterial color="#c9c2b6" roughness={0.35} />
      </mesh>
      <mesh position={[0, 4.15, 0]}>
        <boxGeometry args={[W, 0.3, W]} />
        <meshStandardMaterial color="#f3f1ec" roughness={0.9} />
      </mesh>
      <mesh position={[0, ROOF, 0]}>
        <boxGeometry args={[W + 0.2, 0.3, W + 0.2]} />
        <meshStandardMaterial color="#d9d7d1" roughness={0.9} />
      </mesh>

      {/* façade piers */}
      {[-HALF + 0.35, HALF - 0.35].map((x) => (
        <mesh key={x} position={[x, GF / 2, FRONT + 0.15]}>
          <boxGeometry args={[0.7, GF, 0.4]} />
          <meshStandardMaterial {...facade} />
        </mesh>
      ))}
      {/* canopy over the shopfront, with downlights */}
      <mesh position={[0, GF + 0.2, FRONT + 0.35]}>
        <boxGeometry args={[W + 0.1, 0.4, 0.9]} />
        <meshStandardMaterial {...facade} />
      </mesh>
      {[-4, -1.3, 1.3, 4].map((x) => (
        <mesh key={x} position={[x, GF - 0.005, FRONT + 0.5]} rotation-x={Math.PI / 2}>
          <circleGeometry args={[0.09, 12]} />
          <meshBasicMaterial color={[3, 2.7, 2.2]} toneMapped={false} />
        </mesh>
      ))}
      <pointLight position={[0, GF - 0.3, FRONT + 1.4]} color="#ffe2b8" intensity={16} distance={10} decay={1.6} />

      {/* glass shopfront (entrance gap at x 0…2 where the visitor walks in) */}
      {[
        [-HALF + 0.7, 0],
        [2, HALF - 0.7 - 1.3],
      ].map(([a, b]) => (
        <mesh key={a} position={[(a + b) / 2, (GF + 0.25) / 2, FRONT - 0.3]}>
          <boxGeometry args={[b - a, GF - 0.25, 0.04]} />
          <meshStandardMaterial color="#2a3a44" metalness={0.7} roughness={0.08} transparent opacity={0.32} depthWrite={false} />
        </mesh>
      ))}
      {[-HALF + 0.7, -2.6, 0, 2, HALF - 2].map((x) => (
        <mesh key={x} position={[x, (GF + 0.25) / 2, FRONT - 0.28]}>
          <boxGeometry args={[0.06, GF - 0.25, 0.08]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* open glass doors, swung inward */}
      {[0, 2].map((x, i) => (
        <mesh key={x} position={[x + (i ? -0.08 : 0.08), 1.4, FRONT - 0.8]} rotation-y={i ? 1.25 : -1.25}>
          <boxGeometry args={[0.9, 2.3, 0.03]} />
          <meshStandardMaterial color="#2a3a44" metalness={0.7} roughness={0.08} transparent opacity={0.35} depthWrite={false} />
        </mesh>
      ))}
      {/* the poster-covered door on the right */}
      <mesh position={[HALF - 1.35, 1.45, FRONT - 0.29]}>
        <planeGeometry args={[1.25, 2.4]} />
        <meshStandardMaterial map={posterDoorTexture()} roughness={0.4} />
      </mesh>

      {/* things seen through the glass, and by the door */}
      <DollStatue position={[-1.3, 0.25, FRONT - 1]} />
      <mesh position={[2.9, 1.05, FRONT - 0.9]}>
        <boxGeometry args={[0.8, 1.6, 0.4]} />
        <meshStandardMaterial map={rackTexture()} roughness={0.7} />
      </mesh>
      <Planter position={[3.7, 0.25, FRONT - 0.8]} />
      <Planter position={[-3.4, 0.25, FRONT - 0.8]} scale={0.85} />
      <Swan position={[-0.35, 0.25, FRONT + 0.1]} rotation-y={0.3} />
      <Swan position={[2.35, 0.25, FRONT + 0.1]} rotation-y={Math.PI - 0.3} />

      {/* ── SAINI DHABA lightbox ── */}
      <NeonSign position={[0, 4.95, FRONT + 0.5]} width={W - 0.2} />

      {/* ── first floor (motel) ── */}
      <mesh position={[0, 7.1, FRONT + 0.02]}>
        <boxGeometry args={[W - 0.6, 2.6, 0.04]} />
        <meshStandardMaterial color="#1f2c35" metalness={0.8} roughness={0.06} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      {[-HALF + 0.3, -2, 2, HALF - 0.3].map((x) => (
        <mesh key={x} position={[x, 7.1, FRONT + 0.06]}>
          <boxGeometry args={[x === -2 || x === 2 ? 0.08 : 0.6, 2.7, 0.12]} />
          <meshStandardMaterial {...facade} />
        </mesh>
      ))}
      <mesh position={[0, 5.78, FRONT + 0.1]}>
        <boxGeometry args={[W, 0.16, 0.3]} />
        <meshStandardMaterial {...facade} />
      </mesh>
      {/* lit motel lobby behind the glass */}
      <mesh position={[0, 8.25, FRONT - 1.2]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[W - 1, 2]} />
        <meshStandardMaterial color="#f2efe8" emissive="#fff1d6" emissiveIntensity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {[-3.5, 0, 3.5].map((x) => (
        <mesh key={x} position={[x, 8.22, FRONT - 1]}>
          <boxGeometry args={[1.2, 0.03, 0.12]} />
          <meshBasicMaterial color={[2.2, 2.3, 2.3]} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, 7, FRONT - 2.2]}>
        <planeGeometry args={[W - 0.6, 2.6]} />
        <meshStandardMaterial color="#cbbfae" emissive="#ffd9a8" emissiveIntensity={0.12} />
      </mesh>

      {/* VIKRAM MOTEL band */}
      <mesh position={[0, 9.4, FRONT + 0.2]}>
        <boxGeometry args={[W + 0.2, 1.9, 0.3]} />
        <meshStandardMaterial {...facade} />
      </mesh>
      <mesh position={[0.4, 9.4, FRONT + 0.36]}>
        <planeGeometry args={[(W - 1) * 0.92, ((W - 1) * 0.92 * 300) / 1536]} />
        <meshStandardMaterial map={motelBoardTexture()} emissive="#ffffff" emissiveMap={motelBoardTexture()} emissiveIntensity={0.55} roughness={0.6} />
      </mesh>

      {/* rooftop billboard frame */}
      <group position={[-3.8, ROOF, -1]} rotation-y={0.55}>
        {[-1.8, 1.8].map((x) => (
          <mesh key={x} position={[x, 1.6, 0]}>
            <boxGeometry args={[0.12, 3.2, 0.12]} />
            <meshStandardMaterial color="#555" metalness={0.6} roughness={0.5} />
          </mesh>
        ))}
        <mesh position={[0, 3.6, 0]}>
          <boxGeometry args={[4.6, 2.4, 0.1]} />
          <meshStandardMaterial color="#9ea3a8" metalness={0.5} roughness={0.6} />
        </mesh>
      </group>
      <Tower position={[3, 0, -11]} />

      {/* ── right side: strip sign, standee, statue, pole, shrubs ── */}
      <mesh position={[HALF + 0.25, 6.4, FRONT + 0.1]} rotation-y={0.25}>
        <boxGeometry args={[0.85, 4.6, 0.12]} />
        <meshStandardMaterial map={stripSignTexture()} emissive="#ffffff" emissiveMap={stripSignTexture()} emissiveIntensity={0.25} />
      </mesh>
      <group position={[HALF + 0.6, 0, 11.6]} rotation-y={-0.9}>
        {[-0.7, 0.7].map((x) => (
          <mesh key={x} position={[x, 2.6, -0.05]}>
            <boxGeometry args={[0.1, 5.2, 0.1]} />
            <meshStandardMaterial color="#3a2a22" />
          </mesh>
        ))}
        <mesh position={[0, 3.4, 0]}>
          <boxGeometry args={[1.5, 3, 0.08]} />
          <meshStandardMaterial color="#2a2448" />
        </mesh>
        <mesh position={[0, 3.4, 0.045]}>
          <planeGeometry args={[1.44, 2.9]} />
          <meshStandardMaterial map={standeeTexture(PHONE)} roughness={0.7} emissive="#ffffff" emissiveMap={standeeTexture(PHONE)} emissiveIntensity={0.18} />
        </mesh>
      </group>
      <BhangraStatue position={[HALF - 0.9, 0.03, 12.2]} rotation-y={-0.75} />
      <pointLight position={[HALF - 2.2, 3.4, 13.4]} color="#ffd9a0" intensity={8} distance={7} decay={1.6} />
      {/* concrete electric pole + wires */}
      <mesh position={[6.9, 4.6, 12.8]}>
        <boxGeometry args={[0.24, 9.2, 0.24]} />
        <meshStandardMaterial color="#9a958c" roughness={1} />
      </mesh>
      <mesh position={[6.9, 8.6, 12.8]}>
        <boxGeometry args={[0.1, 0.1, 1.4]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      {wires.map((pts, i) => (
        <Line key={i} points={pts} color="#111" lineWidth={1} />
      ))}
      {[
        [7.6, 9.6, 1],
        [7.9, 11, 1.2],
        [7.4, 12.6, 0.9],
        [8.3, 8.2, 1.1],
      ].map(([x, z, s], i) => (
        <mesh key={i} position={[x, 0.7 * s, z]} scale={[s, s * 1.2, s]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#284d22" roughness={1} flatShading />
        </mesh>
      ))}

      {/* forecourt: dustbin + parked scooters */}
      <group position={[-HALF + 0.35, 0.03, FRONT + 0.75]}>
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.28, 0.23, 0.84, 16]} />
          <meshStandardMaterial color="#2fa58d" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.87, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.07, 16]} />
          <meshStandardMaterial color="#278c78" roughness={0.5} />
        </mesh>
      </group>
      <Scooter color="#17181a" position={[-3.9, 0.03, FRONT + 1.0]} rotation-y={-0.15} />
      <Scooter color="#ecebe7" position={[-2.1, 0.03, FRONT + 0.75]} rotation-y={0.1} />

      {/* ── inside: counter, menu, tables ── */}
      <mesh position={[0, 2.2, -FRONT + 0.16]}>
        <boxGeometry args={[W - 0.4, 3.9, 0.02]} />
        <meshStandardMaterial color="#e9dcc4" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.85, -FRONT + 0.17]}>
        <boxGeometry args={[W - 0.4, 1.2, 0.02]} />
        <meshStandardMaterial color="#7A1F2B" roughness={0.9} />
      </mesh>
      <mesh position={[-1.6, 2.6, -FRONT + 0.19]}>
        <planeGeometry args={[2.2, 2.2]} />
        <meshStandardMaterial map={wallMenuTexture()} roughness={0.9} />
      </mesh>
      <group position={[-4.3, 0.25, -0.5]} rotation-y={Math.PI / 2}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[4.2, 1.1, 0.9]} />
          <meshStandardMaterial color="#7A1F2B" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.14, 0]}>
          <boxGeometry args={[4.4, 0.08, 1.1]} />
          <meshStandardMaterial color="#2b2422" roughness={0.3} metalness={0.2} />
        </mesh>
        <Kettle position={[-1.2, 1.18, 0]} />
        <mesh position={[0.3, 1.4, -0.1]}>
          <cylinderGeometry args={[0.32, 0.3, 0.45, 18, 1, true]} />
          <meshStandardMaterial {...steel} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.3, 1.55, -0.1]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[0.3, 18]} />
          <meshStandardMaterial color="#5a2a12" roughness={0.5} />
        </mesh>
        <Puffs position={[0.3, 1.6, -0.1]} count={6} height={1} spread={0.12} size={0.45} speed={0.25} opacity={0.3} />
        {[0, 1, 2, 3].map((i) => (
          <SteelGlass key={i} position={[1.3 + (i % 2) * 0.13, 1.26, (i < 2 ? 0 : 0.14) - 0.05]} />
        ))}
      </group>
      <Table position={[1.6, 0.25, -3.6]} />
      <Table position={[4.3, 0.25, -3.6]} />
      <Table position={[1.6, 0.25, -0.9]} />
      <Table position={[4.3, 0.25, -0.9]} />
      <Fan position={[3, 3.6, -2.2]} />
      {/* LED ceiling panels */}
      {[-3, 0, 3].flatMap((x) =>
        [-3, 1].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 3.99, z]} rotation-x={Math.PI / 2}>
            <planeGeometry args={[0.6, 0.6]} />
            <meshBasicMaterial color={[2.3, 2.2, 1.9]} toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        )),
      )}
      <pointLight position={[1, 3.4, -1]} color="#ffd9a6" intensity={24} distance={14} decay={1.5} />
      <pointLight position={[-1, 3.2, 3.6]} color="#ffe6c4" intensity={10} distance={8} decay={1.5} />

      {/* neighbours: older motel behind the wall (left), low shops (right) */}
      <group position={[-12.2, 0, -1]}>
        <mesh position={[0, 3.3, 0]}>
          <boxGeometry args={[11, 6.6, 9]} />
          <meshStandardMaterial color="#d6c4a6" roughness={0.95} />
        </mesh>
        <mesh position={[0, 6.75, 0]}>
          <boxGeometry args={[11.2, 0.3, 9.2]} />
          <meshStandardMaterial color="#b9a88c" />
        </mesh>
        <mesh position={[0.6, 5.6, 4.52]}>
          <planeGeometry args={[8.5, 1.4]} />
          <meshStandardMaterial color="#e8dcc5" emissive="#f4e6c9" emissiveIntensity={0.12} />
        </mesh>
        {[-3.4, -1, 1.4, 3.8].map((x) => (
          <mesh key={x} position={[x, 3.4, 4.52]}>
            <planeGeometry args={[1.2, 1.3]} />
            <meshStandardMaterial color="#2a2620" emissive="#ffcf8a" emissiveIntensity={x === -1 ? 0.6 : 0.05} />
          </mesh>
        ))}
      </group>
      <group position={[20, 0, -1.5]}>
        <mesh position={[0, 2.4, 0]}>
          <boxGeometry args={[18, 4.8, 9]} />
          <meshStandardMaterial color="#cdbfa9" roughness={0.95} />
        </mesh>
        {[-6, -2, 2, 6].map((x) => (
          <mesh key={x} position={[x, 1.5, 4.52]}>
            <planeGeometry args={[3, 2.6]} />
            <meshStandardMaterial color="#4a4640" metalness={0.4} roughness={0.6} />
          </mesh>
        ))}
      </group>

      {high && <Puffs position={[-4.6, ROOF + 0.4, -4.5]} count={5} height={3} spread={0.3} size={1.1} speed={0.08} color="#6f6a70" opacity={0.14} />}
    </group>
  )
}
