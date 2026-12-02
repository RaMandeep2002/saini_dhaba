import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { softDotTexture } from './textures'

type PuffProps = {
  position: [number, number, number]
  count?: number
  height?: number
  spread?: number
  size?: number
  speed?: number
  color?: string
  opacity?: number
}

/** Rising, fading sprites — steam from chai, smoke from the tandoor. */
export function Puffs({ position, count = 8, height = 1.2, spread = 0.15, size = 0.4, speed = 0.25, color = '#ffffff', opacity = 0.35 }: PuffProps) {
  const group = useRef<THREE.Group>(null)
  const tex = softDotTexture()
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ o: i / count, p: Math.random() * 6.28 })), [count])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    group.current?.children.forEach((child, i) => {
      const s = seeds[i]
      const life = (t * speed + s.o) % 1
      const sp = child as THREE.Sprite
      sp.position.set(Math.sin(t * 0.8 + s.p) * spread * (0.4 + life), life * height, Math.cos(t * 0.6 + s.p) * spread * life)
      const k = size * (0.4 + life * 1.4)
      sp.scale.set(k, k, k)
      ;(sp.material as THREE.SpriteMaterial).opacity = opacity * Math.sin(life * Math.PI)
    })
  })
  return (
    <group ref={group} position={position}>
      {seeds.map((_, i) => (
        <sprite key={i}>
          <spriteMaterial map={tex} color={color} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  )
}

/** Glowing embers lifting off the tandoor. */
export function Embers({ position, count = 50 }: { position: [number, number, number]; count?: number }) {
  const ref = useRef<THREE.Points>(null)
  const { geo, seeds } = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    const seeds = Array.from({ length: count }, () => ({ o: Math.random(), a: Math.random() * 6.28, r: Math.random() * 0.35, v: 0.25 + Math.random() * 0.35 }))
    return { geo: g, seeds }
  }, [count])
  const tex = softDotTexture()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const arr = geo.attributes.position.array as Float32Array
    seeds.forEach((s, i) => {
      const life = (t * s.v + s.o) % 1
      arr[i * 3] = Math.cos(s.a + t) * s.r * (1 + life * 2)
      arr[i * 3 + 1] = life * 3.2
      arr[i * 3 + 2] = Math.sin(s.a + t * 0.7) * s.r * (1 + life * 2)
    })
    geo.attributes.position.needsUpdate = true
  })
  return (
    <points ref={ref} geometry={geo} position={position} frustumCulled={false}>
      <pointsMaterial
        map={tex}
        size={0.12}
        color={[3, 1.3, 0.4]}
        toneMapped={false}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** A point light that flickers like fire. */
export function FireLight({ position, intensity = 12, color = '#ff8a3d', distance = 14 }: { position: [number, number, number]; intensity?: number; color?: string; distance?: number }) {
  const ref = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) ref.current.intensity = intensity * (0.82 + Math.sin(t * 13) * 0.06 + Math.sin(t * 7.3) * 0.08 + Math.random() * 0.06)
  })
  return <pointLight ref={ref} position={position} color={color} intensity={intensity} distance={distance} decay={1.8} />
}
