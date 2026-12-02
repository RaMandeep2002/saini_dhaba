import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import World from './World'
import Dhaba from './Dhaba'
import Truck from './Truck'
import Rig from './Rig'
import { useApp } from '../store/app'

/** Flags the loader once a few frames have actually rendered. */
function ReadySignal() {
  const frames = useRef(0)
  const set = useApp((s) => s.set)
  useFrame(() => {
    frames.current++
    if (frames.current === 4) set({ sceneReady: true })
  })
  return null
}

/** The persistent full-screen 3D stage: highway → dhaba → highway. */
export default function Experience() {
  const tier = useApp((s) => s.tier)
  const active = useApp((s) => s.canvasActive)
  const high = tier === 'high'

  useEffect(() => {
    // module is loaded & mounted → loader can advance
    useApp.getState().set({ sceneMounted: true })
  }, [])

  return (
    <Canvas
      style={{ position: 'fixed', inset: 0, zIndex: 0 }}
      aria-hidden
      frameloop={active ? 'always' : 'never'}
      dpr={high ? [1, 1.75] : [1, 1.25]}
      gl={{ antialias: !high, powerPreference: 'high-performance', stencil: false }}
      camera={{ fov: 50, near: 0.1, far: 700, position: [3, 5, 150] }}
      onCreated={({ gl }) => {
        // if the GPU gives up (driver reset, memory pressure), fall back to the 2.5D scene
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault()
          console.warn('[saini-dhaba] WebGL context lost — switching to 2.5D fallback')
          useApp.getState().set({ tier: 'static', sceneReady: true })
        })
      }}
    >
      <color attach="background" args={['#1B1A3A']} />
      <fog attach="fog" args={['#1d1a38', 28, 210]} />
      <hemisphereLight args={['#5a5ca0', '#1a1408', 0.7]} />
      <directionalLight position={[-60, 80, -120]} intensity={0.55} color="#a9b8ff" />
      <ambientLight intensity={0.12} />

      <World tier={high ? 'high' : 'low'} />
      <Dhaba high={high} position={[17, 0, 0]} rotation-y={-Math.PI / 2} />
      <Truck variant={1} position={[9.5, 0, -15]} rotation-y={Math.PI * 0.78} />
      <Rig high={high} />
      <Sparkles count={high ? 90 : 35} scale={[26, 6, 34]} position={[13, 3, 2]} size={3} speed={0.3} color="#F2B705" opacity={0.7} />

      {high && (
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={1.05} luminanceThreshold={0.9} luminanceSmoothing={0.2} radius={0.7} />
          <Vignette eskil={false} offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
      <ReadySignal />
    </Canvas>
  )
}
