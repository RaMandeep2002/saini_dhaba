import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import Truck from './Truck'
import { story } from '../lib/story'

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (x: number) => x * x * (3 - 2 * x)

/** Road path the visitor's truck follows, from far down the highway into the forecourt. */
const DRIVE = new THREE.CatmullRomCurve3([v(2, 0, 140), v(2, 0, 70), v(2, 0, 30), v(3, 0, 20), v(6.2, 0, 14.5), v(8.6, 0, 12)])

/*
 * The dhaba sits at world x≈11 (shopfront) facing the road, its centre at z≈0.
 * Hero end frame: standing on the road shoulder, square on to the shopfront like the
 * street view, with the parked truck to the right.
 */
const ARRIVE_POS = v(-3.2, 3.2, 2.6)
const ARRIVE_LOOK = v(11, 4.9, -0.2)

/** Walk across the pavers, through the open glass doors, into the dining hall. */
const WALK_POS = new THREE.CatmullRomCurve3([ARRIVE_POS, v(5.5, 2.1, 1.6), v(10.6, 1.75, 1), v(13, 1.65, -0.5), v(14, 1.65, -1.5)])
const WALK_LOOK = new THREE.CatmullRomCurve3([ARRIVE_LOOK, v(14, 2.1, 1), v(17, 1.6, 1.2), v(19.2, 1.3, 3), v(19.5, 1.0, 4)])

const OUT_POS = new THREE.CatmullRomCurve3([v(14, 1.65, -1.5), v(9, 2.6, 3), v(-1, 6, 14), v(-24, 20, 44)])
const OUT_LOOK = new THREE.CatmullRomCurve3([v(19.5, 1.0, 4), v(14, 3, 1), v(12, 5, 0), v(11, 3, -3)])

const tmpA = new THREE.Vector3()
const tmpB = new THREE.Vector3()
const fwd = new THREE.Vector3()
const right = new THREE.Vector3()
const UP = new THREE.Vector3(0, 1, 0)

export default function Rig({ high }: { high: boolean }) {
  const truck = useRef<THREE.Group>(null)
  const odometer = useRef(0)
  const lastU = useRef(0)
  const look = useMemo(() => ARRIVE_LOOK.clone(), [])
  const { camera, pointer } = useThree()
  const first = useRef(true)

  useFrame((_, dt) => {
    const s = story.s
    const h = clamp01(story.hero)
    const u = 1 - Math.pow(1 - clamp01(h / 0.82), 2.2)

    // ── truck ──
    const tp = DRIVE.getPointAt(u)
    const tan = DRIVE.getTangentAt(Math.min(u, 0.999))
    if (truck.current) {
      truck.current.position.copy(tp)
      truck.current.rotation.y = Math.atan2(tan.x, tan.z)
      truck.current.position.y = Math.sin(performance.now() * 0.02) * 0.015 * (1 - u)
    }
    odometer.current += Math.abs(u - lastU.current) * DRIVE.getLength()
    lastU.current = u

    // ── camera ──
    if (s <= 1) {
      fwd.copy(tan).setY(0).normalize()
      right.crossVectors(fwd, UP).normalize()
      tmpA.copy(tp).addScaledVector(fwd, -10.5).addScaledVector(UP, 4.4).addScaledVector(right, 1.9)
      tmpB.copy(tp).addScaledVector(fwd, 20).addScaledVector(UP, 1.6).addScaledVector(right, 2.2)
      const k = smooth(clamp01((h - 0.62) / 0.38))
      tmpA.lerp(ARRIVE_POS, k)
      tmpB.lerp(ARRIVE_LOOK, k)
    } else if (s <= 2) {
      const w = smooth(clamp01(s - 1))
      WALK_POS.getPointAt(w, tmpA)
      WALK_LOOK.getPointAt(w, tmpB)
    } else if (s < 5) {
      WALK_POS.getPointAt(1, tmpA)
      WALK_LOOK.getPointAt(1, tmpB)
    } else {
      const o = smooth(clamp01(s - 5))
      OUT_POS.getPointAt(o, tmpA)
      OUT_LOOK.getPointAt(o, tmpB)
    }

    if (high) {
      tmpA.x += pointer.x * 0.35
      tmpA.y += pointer.y * 0.2
    }

    if (first.current) {
      camera.position.copy(tmpA)
      look.copy(tmpB)
      first.current = false
    } else {
      const a = 1 - Math.exp(-dt * 4.5)
      camera.position.lerp(tmpA, a)
      look.lerp(tmpB, a)
    }
    camera.lookAt(look)
  })

  return <Truck ref={truck} variant={0} odometer={odometer} headlights={high} />
}
