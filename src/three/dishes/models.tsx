import { useMemo } from 'react'
import * as THREE from 'three'
import { rng } from '../../lib/rng'

const steel = { color: '#d9dde2', metalness: 0.9, roughness: 0.25 } as const
const ceramic = { color: '#f4efe6', roughness: 0.35 } as const

function Bowl({ r = 0.55, curry, depth = 0.32, copper = false }: { r?: number; curry: string; depth?: number; copper?: boolean }) {
  const geo = useMemo(() => {
    const pts: THREE.Vector2[] = []
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * (Math.PI / 2)
      pts.push(new THREE.Vector2(Math.sin(a) * r * 0.9 + r * 0.1, -Math.cos(a) * depth + depth))
    }
    return new THREE.LatheGeometry(pts, 28)
  }, [r, depth])
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial
          color={copper ? '#b8683a' : steel.color}
          metalness={0.9}
          roughness={copper ? 0.3 : 0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, depth * 0.82, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[r * 0.93, 28]} />
        <meshStandardMaterial color={curry} roughness={0.35} />
      </mesh>
    </group>
  )
}

function Plate({ r = 0.75 }: { r?: number }) {
  return (
    <mesh position={[0, 0.03, 0]}>
      <cylinderGeometry args={[r, r * 0.85, 0.06, 32]} />
      <meshStandardMaterial {...ceramic} />
    </mesh>
  )
}

function Scatter({ n, seed, r, y, color, size, shape = 'box' }: { n: number; seed: number; r: number; y: number; color: string; size: number; shape?: 'box' | 'sphere' }) {
  const items = useMemo(() => {
    const rand = rng(seed)
    return Array.from({ length: n }, () => {
      const a = rand() * Math.PI * 2
      const d = Math.sqrt(rand()) * r
      return { p: [Math.cos(a) * d, y, Math.sin(a) * d] as [number, number, number], rot: [rand() * 3, rand() * 3, rand() * 3] as [number, number, number], s: 0.7 + rand() * 0.6 }
    })
  }, [n, seed, r, y])
  return (
    <>
      {items.map((it, i) => (
        <mesh key={i} position={it.p} rotation={it.rot} scale={it.s}>
          {shape === 'box' ? <boxGeometry args={[size, size, size]} /> : <sphereGeometry args={[size / 2, 6, 5]} />}
          <meshStandardMaterial color={color} roughness={0.6} />
        </mesh>
      ))}
    </>
  )
}

export function PaneerTikka() {
  const cols = ['#f3d9a6', '#2f7d32', '#f3d9a6', '#c94f2a', '#f3d9a6', '#e8e0c8']
  return (
    <group>
      <Plate r={0.8} />
      {[-0.2, 0.2].map((z, k) => (
        <group key={z} position={[0, 0.2, z]} rotation-y={k ? 0.15 : -0.1}>
          <mesh rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.012, 0.012, 1.4, 5]} />
            <meshStandardMaterial {...steel} />
          </mesh>
          {cols.map((c, i) => (
            <mesh key={i} position={[-0.5 + i * 0.2, 0, 0]} rotation={[0.3 * i, 0.2, 0.1]}>
              <boxGeometry args={[0.16, 0.16, 0.16]} />
              <meshStandardMaterial color={c} roughness={0.8} emissive={c === '#f3d9a6' ? '#5a1d00' : '#000'} emissiveIntensity={0.25} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0.5, 0.08, 0.45]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[0.1, 0.025, 6, 16]} />
        <meshStandardMaterial color="#c9a3c8" />
      </mesh>
      <mesh position={[-0.5, 0.1, 0.45]}>
        <sphereGeometry args={[0.09, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#cfe05a" />
      </mesh>
    </group>
  )
}

export function ButterChicken() {
  return (
    <group>
      <Bowl curry="#d2561f" copper />
      <mesh position={[0, 0.275, 0]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[0.22, 0.03, 6, 24]} />
        <meshStandardMaterial color="#fff4e0" roughness={0.3} />
      </mesh>
      <Scatter n={7} seed={3} r={0.32} y={0.27} color="#a8431c" size={0.13} />
      <Scatter n={9} seed={5} r={0.4} y={0.285} color="#3f8a2a" size={0.03} />
    </group>
  )
}

export function DalMakhani() {
  return (
    <group>
      <Bowl curry="#5a2414" />
      <mesh position={[0, 0.29, 0]} rotation={[0.2, 0.6, 0]}>
        <boxGeometry args={[0.14, 0.06, 0.14]} />
        <meshStandardMaterial color="#ffe08a" roughness={0.25} />
      </mesh>
      <mesh position={[0.18, 0.268, -0.12]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.12, 16]} />
        <meshStandardMaterial color="#f7efe2" roughness={0.3} />
      </mesh>
      <Scatter n={10} seed={9} r={0.38} y={0.272} color="#3f8a2a" size={0.03} />
      <Scatter n={6} seed={12} r={0.34} y={0.272} color="#b3261e" size={0.04} shape="sphere" />
    </group>
  )
}

export function AlooParantha() {
  return (
    <group>
      <Plate r={0.85} />
      {[0, 1].map((i) => (
        <mesh key={i} position={[-0.1, 0.09 + i * 0.05, 0]} rotation={[0, i * 0.4, 0.03]}>
          <cylinderGeometry args={[0.52, 0.52, 0.04, 28]} />
          <meshStandardMaterial color={i ? '#d99a46' : '#c98a3a'} roughness={0.8} />
        </mesh>
      ))}
      <Scatter n={10} seed={21} r={0.4} y={0.165} color="#7a4317" size={0.05} shape="sphere" />
      <mesh position={[-0.1, 0.19, 0]}>
        <boxGeometry args={[0.16, 0.05, 0.12]} />
        <meshStandardMaterial color="#fff6d8" roughness={0.3} />
      </mesh>
      {/* katoris: curd & achar */}
      <group position={[0.55, 0.06, 0.45]} scale={0.35}>
        <Bowl curry="#fbf7ef" />
      </group>
      <group position={[0.6, 0.06, -0.35]} scale={0.28}>
        <Bowl curry="#b5401b" />
      </group>
      {/* chai */}
      <mesh position={[-0.75, 0.2, 0.55]}>
        <cylinderGeometry args={[0.1, 0.08, 0.26, 16, 1, true]} />
        <meshStandardMaterial {...steel} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.75, 0.3, 0.55]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.095, 16]} />
        <meshStandardMaterial color="#b07a4a" />
      </mesh>
    </group>
  )
}

export function SainiThali() {
  const katoris: [number, number, string][] = [
    [-0.42, -0.32, '#e3a92b'],
    [0, -0.5, '#6a8b2a'],
    [0.42, -0.32, '#e07a3a'],
    [0.5, 0.12, '#fbf7ef'],
  ]
  return (
    <group>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.95, 0.9, 0.05, 40]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[0.93, 0.025, 6, 40]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      {katoris.map(([x, z, c], i) => (
        <group key={i} position={[x, 0.05, z]} scale={0.38}>
          <Bowl curry={c} />
        </group>
      ))}
      {/* rice mound */}
      <mesh position={[-0.3, 0.06, 0.32]} scale={[1, 0.55, 1]}>
        <sphereGeometry args={[0.26, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#fbf8f0" roughness={0.9} />
      </mesh>
      {/* rotis */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0.12, 0.07 + i * 0.018, 0.5]} rotation={[0.08, i * 0.5, 0]}>
          <cylinderGeometry args={[0.26, 0.26, 0.015, 22]} />
          <meshStandardMaterial color="#d8a45e" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0.7, 0.08, 0.5]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.04, 0.02, 0.3]} />
        <meshStandardMaterial color="#2f7d32" />
      </mesh>
    </group>
  )
}

export function ChilliChicken() {
  return (
    <group>
      <Plate r={0.8} />
      <Scatter n={12} seed={33} r={0.45} y={0.14} color="#6b1d12" size={0.15} />
      <Scatter n={8} seed={34} r={0.45} y={0.18} color="#2e8b3a" size={0.1} />
      <Scatter n={7} seed={36} r={0.45} y={0.2} color="#d24a3a" size={0.07} />
      {[0.12, -0.22, 0.3].map((x, i) => (
        <mesh key={i} position={[x, 0.2, -0.2 + i * 0.18]} rotation={[Math.PI / 2 - 0.2, 0, i]}>
          <torusGeometry args={[0.08, 0.015, 5, 14]} />
          <meshStandardMaterial color="#efe2f0" />
        </mesh>
      ))}
      <Scatter n={14} seed={38} r={0.45} y={0.24} color="#9bd16a" size={0.03} />
    </group>
  )
}

export const DISH_MODELS = [PaneerTikka, ButterChicken, DalMakhani, AlooParantha, SainiThali, ChilliChicken]
