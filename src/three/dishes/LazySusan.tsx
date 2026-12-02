import { useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { DISH_MODELS } from './models'

const R = 2.35
const N = DISH_MODELS.length
const STEP = (Math.PI * 2) / N

function Turntable({ pos, active }: { pos: MutableRefObject<number>; active: number }) {
  const group = useRef<THREE.Group>(null)
  const dishes = useRef<(THREE.Group | null)[]>([])
  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const target = -pos.current * STEP
    g.rotation.y += (target - g.rotation.y) * (1 - Math.exp(-dt * 6))
    dishes.current.forEach((d, i) => {
      if (!d) return
      const isActive = i === active
      const s = THREE.MathUtils.lerp(d.scale.x, isActive ? 1.25 : 0.95, 1 - Math.exp(-dt * 6))
      d.scale.setScalar(s)
      d.position.y = THREE.MathUtils.lerp(d.position.y, isActive ? 0.25 + Math.sin(state.clock.elapsedTime * 2) * 0.04 : 0.12, 1 - Math.exp(-dt * 6))
      d.rotation.y += dt * (isActive ? 0.35 : 0.08)
    })
  })
  return (
    <group ref={group}>
      {/* wooden lazy susan */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[3.4, 3.3, 0.18, 64]} />
        <meshStandardMaterial color="#6b3f22" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.045, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[3.15, 3.3, 64]} />
        <meshStandardMaterial color="#F2B705" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.046, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.9, 0.98, 48]} />
        <meshStandardMaterial color="#7A1F2B" roughness={0.5} />
      </mesh>
      {DISH_MODELS.map((Model, i) => (
        <group key={i} position={[Math.sin(i * STEP) * R, 0, Math.cos(i * STEP) * R]}>
          <group ref={(el) => (dishes.current[i] = el)}>
            <Model />
          </group>
        </group>
      ))}
    </group>
  )
}

export default function LazySusan({ pos, active, running }: { pos: MutableRefObject<number>; active: number; running: boolean }) {
  return (
    <Canvas
      frameloop={running ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ fov: 38, position: [0, 3.6, 7.6] }}
      onCreated={({ camera }) => camera.lookAt(0, 0.2, 1.2)}
      gl={{ alpha: true, antialias: true }}
      aria-hidden
    >
      <ambientLight intensity={0.5} />
      <hemisphereLight args={['#ffe2b0', '#2a1020', 0.6]} />
      <spotLight position={[0, 7, 5]} angle={0.5} penumbra={0.8} intensity={120} color="#ffd59a" decay={1.6} />
      <pointLight position={[-4, 2, 2]} intensity={18} color="#E8662A" decay={1.6} />
      <pointLight position={[4, 2, -2]} intensity={10} color="#F2B705" decay={1.6} />
      <Turntable pos={pos} active={active} />
      <ContactShadows position={[0, -0.15, 0]} opacity={0.6} scale={9} blur={2.4} far={2} frames={1} />
    </Canvas>
  )
}

export const DISH_COUNT = N
