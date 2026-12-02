import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { story } from '../lib/story'
import { site } from '../data/site'
import { SAINI_BOARD, sainiBoardTexture, sainiLetterLayout, sainiLitTexture } from './textures'

const ON = new THREE.Color('#ff2e40').multiplyScalar(2.6)
const BOARD_DIM = new THREE.Color(0.22, 0.22, 0.24)
const BOARD_ON = new THREE.Color(1, 1, 1)

/**
 * The white backlit "SAINI DHABA · Breakfast Lunch Dinner" board over the shopfront,
 * as on the real building. The board flickers on, then the red letters light one by one
 * as the visitor pulls in. Driven by `story.hero`.
 *
 * Size is in metres; the board is centred on the group origin, facing +Z.
 */
export default function NeonSign({ width = 11.6, ...props }: JSX.IntrinsicElements['group'] & { width?: number }) {
  const height = (width * SAINI_BOARD.h) / SAINI_BOARD.w
  const board = sainiBoardTexture(site.phoneDisplay.replace(/^0/, '').replace(' ', '-'))
  const lit = sainiLitTexture()

  const boardMat = useMemo(() => new THREE.MeshBasicMaterial({ map: board, color: BOARD_DIM.clone() }), [board])

  /** One plane per letter, cropped out of the lit-letter texture. */
  const letters = useMemo(() => {
    const pad = 18
    return sainiLetterLayout().map((l, i) => {
      const u0 = (l.cx - l.w / 2 - pad) / SAINI_BOARD.w
      const uw = (l.w + pad * 2) / SAINI_BOARD.w
      const vh = 0.72
      const v0 = 1 - SAINI_BOARD.y / SAINI_BOARD.h - vh / 2
      const tex = lit.clone()
      tex.needsUpdate = true
      tex.repeat.set(uw, vh)
      tex.offset.set(u0, v0)
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        color: new THREE.Color(0, 0, 0),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        blending: THREE.AdditiveBlending,
      })
      return {
        ch: l.ch,
        i,
        mat,
        x: (u0 + uw / 2 - 0.5) * width,
        y: (v0 + vh / 2 - 0.5) * height,
        w: uw * width,
        h: vh * height,
      }
    })
  }, [lit, width, height])

  const light = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const p = story.s >= 1 ? 1 : story.hero

    // board tubes stutter on first
    const since = p - 0.32
    const boardOn = since <= 0 ? 0 : since < 0.06 ? (Math.random() > 0.5 ? 1 : 0.15) : 1
    boardMat.color.copy(BOARD_DIM).lerp(BOARD_ON, boardOn)

    let litCount = 0
    letters.forEach((l) => {
      if (l.ch === ' ') return
      const s = p - (0.42 + l.i * 0.03)
      let on = 0
      if (s > 0) {
        on = s < 0.05 ? (Math.random() > 0.45 ? 1 : 0.1) : 1
        // one tired letter, like on every real sign
        if (l.i === 9 && Math.sin(t * 2.3) > 0.985) on = 0.25
      }
      litCount += on
      l.mat.color.copy(ON).multiplyScalar(on)
    })
    if (light.current) light.current.intensity = boardOn * 10 + litCount * 1.4
  })

  return (
    <group {...props}>
      {/* lightbox body */}
      <mesh position={[0, 0, -0.16]}>
        <boxGeometry args={[width + 0.12, height + 0.12, 0.3]} />
        <meshStandardMaterial color="#d9d8d3" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0, 0]} material={boardMat}>
        <planeGeometry args={[width, height]} />
      </mesh>
      {letters.map((l) =>
        l.ch === ' ' ? null : (
          <mesh key={l.i} position={[l.x, l.y, 0.012]} material={l.mat}>
            <planeGeometry args={[l.w, l.h]} />
          </mesh>
        ),
      )}
      <pointLight ref={light} position={[0, -0.6, 2.2]} color="#fff2e2" intensity={0} distance={13} decay={1.5} />
    </group>
  )
}
