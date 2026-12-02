import { forwardRef, useMemo, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { truckArtTexture } from './textures'

type Props = JSX.IntrinsicElements['group'] & {
  variant?: 0 | 1
  /** Shared ref holding distance travelled, used to spin the wheels. */
  odometer?: MutableRefObject<number>
  headlights?: boolean
}

/** A low-poly, hand-painted Punjabi goods truck. Front faces +Z. */
const Truck = forwardRef<THREE.Group, Props>(function Truck({ variant = 0, odometer, headlights = false, ...props }, ref) {
  const art = truckArtTexture(variant)
  const base = variant === 0 ? '#1f6f8b' : '#7A1F2B'
  const cabin = variant === 0 ? '#E8662A' : '#F2B705'
  const wheels = useRef<THREE.Group>(null)

  const cargoMats = useMemo(() => {
    const plain = new THREE.MeshStandardMaterial({ color: base, roughness: 0.6 })
    const painted = new THREE.MeshStandardMaterial({ map: art, roughness: 0.55 })
    const top = new THREE.MeshStandardMaterial({ color: '#2b2b2b', roughness: 0.9 })
    // +x, -x, +y, -y, +z, -z
    return [painted, painted, top, plain, plain, painted]
  }, [art, base])

  const target = useMemo(() => {
    const o = new THREE.Object3D()
    o.position.set(0, 0, 30)
    return o
  }, [])

  useFrame(() => {
    if (wheels.current && odometer) {
      wheels.current.children.forEach((w) => (w.rotation.x = odometer.current / 0.5))
    }
  })

  return (
    <group ref={ref} {...props}>
      {/* chassis */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[2.3, 0.35, 7.6]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>
      {/* cargo body with painted sides & back */}
      <mesh position={[0, 2.45, -1.1]} material={cargoMats}>
        <boxGeometry args={[2.5, 2.7, 5.2]} />
      </mesh>
      {/* cabin */}
      <mesh position={[0, 2.05, 2.75]}>
        <boxGeometry args={[2.4, 1.9, 1.9]} />
        <meshStandardMaterial color={cabin} roughness={0.5} />
      </mesh>
      {/* decorated crown above the windscreen */}
      <mesh position={[0, 3.25, 3.35]} rotation-x={-0.35}>
        <boxGeometry args={[2.6, 0.6, 0.25]} />
        <meshStandardMaterial color="#7A1F2B" roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.25, 3.49]} rotation-x={-0.35}>
        <planeGeometry args={[2.3, 0.35]} />
        <meshStandardMaterial map={art} />
      </mesh>
      {/* windscreen */}
      <mesh position={[0, 2.35, 3.71]}>
        <planeGeometry args={[2.1, 0.9]} />
        <meshStandardMaterial color="#20304a" metalness={0.6} roughness={0.15} />
      </mesh>
      {/* bumper + grille */}
      <mesh position={[0, 1.05, 3.75]}>
        <boxGeometry args={[2.5, 0.3, 0.15]} />
        <meshStandardMaterial color="#cfcfcf" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* headlights */}
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, 1.45, 3.72]}>
          <circleGeometry args={[0.16, 16]} />
          <meshBasicMaterial color={headlights ? [4, 3.6, 2.6] : '#777'} toneMapped={false} />
        </mesh>
      ))}
      {/* tail lights */}
      {[-1.05, 1.05].map((x) => (
        <mesh key={x} position={[x, 1.25, -3.72]} rotation-y={Math.PI}>
          <planeGeometry args={[0.28, 0.18]} />
          <meshBasicMaterial color={[3, 0.25, 0.15]} toneMapped={false} />
        </mesh>
      ))}
      {/* mud flaps with tassels */}
      {[-0.95, 0.95].map((x) => (
        <group key={x} position={[x, 0.55, -3.5]}>
          <mesh>
            <boxGeometry args={[0.5, 0.6, 0.04]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          {[-0.18, 0, 0.18].map((tx) => (
            <mesh key={tx} position={[tx, -0.36, 0]}>
              <coneGeometry args={[0.05, 0.16, 6]} />
              <meshStandardMaterial color={tx === 0 ? '#F2B705' : '#d23a2f'} />
            </mesh>
          ))}
        </group>
      ))}
      {/* wheels */}
      <group ref={wheels}>
        {[2.6, -1.4, -2.6].flatMap((z) =>
          [-1.1, 1.1].map((x) => (
            <mesh key={`${x}${z}`} position={[x, 0.5, z]} rotation-z={Math.PI / 2}>
              <cylinderGeometry args={[0.5, 0.5, 0.38, 14]} />
              <meshStandardMaterial color="#111" roughness={0.9} />
            </mesh>
          )),
        )}
      </group>
      {headlights && (
        <>
          <primitive object={target} />
          <spotLight
            position={[0, 1.5, 3.9]}
            target={target}
            angle={0.55}
            penumbra={0.7}
            intensity={160}
            distance={60}
            decay={1.6}
            color="#ffe3b0"
          />
        </>
      )}
    </group>
  )
})

export default Truck
