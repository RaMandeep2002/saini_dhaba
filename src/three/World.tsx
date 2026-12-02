import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Stars } from '@react-three/drei'
import { rng } from '../lib/rng'


/** True for points inside the dhaba lot, where no crops/trees should grow. */
const inLot = (x: number, z: number) => x > 3.5 && x < 34 && z > -26 && z < 26

function Sky() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color('#07061a') },
          mid: { value: new THREE.Color('#1B1A3A') },
          horizon: { value: new THREE.Color('#5b2337') },
          glow: { value: new THREE.Color('#E8662A') },
        },
        vertexShader: /* glsl */ `
          varying vec3 vPos;
          void main(){ vPos = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `
          uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 glow;
          varying vec3 vPos;
          void main(){
            float h = vPos.y;
            vec3 c = mix(horizon, mid, smoothstep(-0.02, 0.22, h));
            c = mix(c, top, smoothstep(0.25, 0.85, h));
            // last light of dusk, far down the highway
            float dusk = pow(max(0.0, -vPos.z), 3.0) * (1.0 - smoothstep(0.0, 0.18, h));
            c += glow * dusk * 0.35;
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    [],
  )
  return (
    <mesh material={mat} renderOrder={-1}>
      <sphereGeometry args={[400, 32, 16]} />
    </mesh>
  )
}

function Fields({ count }: { count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    const r = rng(11)
    const o = new THREE.Object3D()
    const green = new THREE.Color('#5d7a22')
    const yellow = new THREE.Color('#c99a0a')
    const c = new THREE.Color()
    let i = 0
    while (i < count) {
      const side = r() < 0.5 ? -1 : 1
      const x = side * (6 + Math.pow(r(), 1.3) * 80)
      const z = -180 + r() * 340
      if (inLot(x, z)) continue
      o.position.set(x, 0, z)
      const s = 0.6 + r() * 0.8
      o.scale.set(s, s * (0.8 + r() * 0.8), s)
      o.rotation.y = r() * Math.PI
      o.updateMatrix()
      m.setMatrixAt(i, o.matrix)
      c.copy(green).lerp(yellow, Math.pow(r(), 0.7))
      m.setColorAt(i, c)
      i++
    }
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }, [count])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <coneGeometry args={[0.35, 0.9, 5]} />
      <meshStandardMaterial roughness={0.9} />
    </instancedMesh>
  )
}

function Trees({ count }: { count: number }) {
  const trunks = useRef<THREE.InstancedMesh>(null)
  const tops = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const r = rng(29)
    const o = new THREE.Object3D()
    let i = 0
    while (i < count) {
      const side = r() < 0.5 ? -1 : 1
      const near = i < count * 0.6
      const x = side * (near ? 7 + r() * 4 : 20 + r() * 70)
      const z = -200 + r() * 360
      if (inLot(x, z)) continue
      const s = 0.8 + r() * 0.9
      o.position.set(x, 1.2 * s, z)
      o.scale.set(s, s, s)
      o.rotation.set(0, r() * 6, 0)
      o.updateMatrix()
      trunks.current!.setMatrixAt(i, o.matrix)
      o.position.y = 3.2 * s
      o.scale.set(s * (1 + r() * 0.4), s * (0.9 + r() * 0.5), s * (1 + r() * 0.4))
      o.updateMatrix()
      tops.current!.setMatrixAt(i, o.matrix)
      i++
    }
    trunks.current!.instanceMatrix.needsUpdate = true
    tops.current!.instanceMatrix.needsUpdate = true
  }, [count])
  return (
    <>
      <instancedMesh ref={trunks} args={[undefined, undefined, count]} frustumCulled={false}>
        <cylinderGeometry args={[0.12, 0.2, 2.4, 5]} />
        <meshStandardMaterial color="#3b2a1e" roughness={1} />
      </instancedMesh>
      <instancedMesh ref={tops} args={[undefined, undefined, count]} frustumCulled={false}>
        <icosahedronGeometry args={[1.6, 0]} />
        <meshStandardMaterial color="#1f3a1c" roughness={1} flatShading />
      </instancedMesh>
    </>
  )
}

function Road() {
  const dashes = useRef<THREE.InstancedMesh>(null)
  const N = 70
  useLayoutEffect(() => {
    const o = new THREE.Object3D()
    for (let i = 0; i < N; i++) {
      o.position.set(0, 0.025, -200 + i * 6)
      o.updateMatrix()
      dashes.current!.setMatrixAt(i, o.matrix)
    }
    dashes.current!.instanceMatrix.needsUpdate = true
  }, [])
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[8, 420]} />
        <meshStandardMaterial color="#26252b" roughness={0.85} />
      </mesh>
      {[-3.75, 3.75].map((x) => (
        <mesh key={x} rotation-x={-Math.PI / 2} position={[x, 0.02, 0]}>
          <planeGeometry args={[0.15, 420]} />
          <meshStandardMaterial color="#d9d2c0" roughness={0.6} />
        </mesh>
      ))}
      <instancedMesh ref={dashes} args={[undefined, undefined, N]} frustumCulled={false}>
        <boxGeometry args={[0.16, 0.01, 2.6]} />
        <meshStandardMaterial color="#F2B705" emissive="#F2B705" emissiveIntensity={0.15} roughness={0.5} />
      </instancedMesh>
      {/* gravel forecourt of the dhaba */}
      <mesh rotation-x={-Math.PI / 2} position={[18, 0.015, 0]}>
        <planeGeometry args={[28, 50]} />
        <meshStandardMaterial color="#3a2f27" roughness={1} />
      </mesh>
      {/* milestone */}
      <group position={[4.6, 0, 30]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.45, 0.9, 0.2]} />
          <meshStandardMaterial color="#e9e4d8" />
        </mesh>
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.225, 0.225, 0.2, 12, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#F2B705" />
        </mesh>
      </group>
    </group>
  )
}

export default function World({ tier }: { tier: 'high' | 'low' }) {
  const high = tier === 'high'
  return (
    <group>
      <Sky />
      <Stars radius={260} depth={60} count={high ? 2500 : 1000} factor={5} saturation={0.2} fade speed={0.4} />
      {/* moon */}
      <mesh position={[-90, 95, -260]}>
        <sphereGeometry args={[7, 24, 16]} />
        <meshBasicMaterial color={[2.2, 2.1, 1.8]} toneMapped={false} fog={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[600, 600]} />
        <meshStandardMaterial color="#1a2012" roughness={1} />
      </mesh>
      <Road />
      <Fields count={high ? 5000 : 1800} />
      <Trees count={high ? 90 : 45} />
      {/* distant hills (Shivaliks) */}
      {[-140, -60, 30, 120].map((x, i) => (
        <mesh key={x} position={[x, -14, -300]} scale={[90 + i * 10, 40 + (i % 2) * 14, 30]}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshBasicMaterial color="#14132b" fog={false} />
        </mesh>
      ))}
    </group>
  )
}
