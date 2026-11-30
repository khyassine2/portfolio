'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

// Pointer tracked on window so the HTML on top of the canvas never blocks it.
const pointer = { x: 0, y: 0 }

const LIME = '#c6f36b'
const VIOLET = '#8b5cf6'

function Satellites() {
  return (
    <>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
        <mesh position={[-1.9, 1.25, -1.4]}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshStandardMaterial color={LIME} roughness={0.2} metalness={0.1} emissive={LIME} emissiveIntensity={0.25} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={2} floatIntensity={1.2}>
        <mesh position={[1.85, -1.15, -1]}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color={VIOLET} roughness={0.25} metalness={0.3} flatShading />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={2.4} floatIntensity={1}>
        <mesh position={[1.5, 1.55, -2.2]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={1} />
        </mesh>
      </Float>
      <Float speed={1.4} rotationIntensity={1.6} floatIntensity={1.6}>
        <mesh position={[-1.6, -1.45, -0.6]} rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[0.32, 0.12, 16, 40]} />
          <meshStandardMaterial color={LIME} roughness={0.3} metalness={0.4} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1.8} floatIntensity={0.8}>
        <mesh position={[0.1, -2, -2.6]} rotation={[0.4, 0.6, 0]}>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#ffffff" roughness={0.15} metalness={1} />
        </mesh>
      </Float>
      <Float speed={1} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[0.4, 2.1, -3]}>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshStandardMaterial color={VIOLET} roughness={0.2} emissive={VIOLET} emissiveIntensity={0.4} />
        </mesh>
      </Float>
    </>
  )
}

function Centerpiece() {
  const group = useRef<THREE.Group>(null!)
  const knot = useRef<THREE.Mesh>(null!)
  const { width, height } = useThree((s) => s.viewport)
  const desktop = width > 6.5

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    knot.current.rotation.x += dt * 0.12
    knot.current.rotation.y += dt * 0.18
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.45, 2.5, dt)
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.3, 2.5, dt)
    group.current.position.y = (desktop ? 0.15 : height * 0.24) + Math.sin(t * 0.8) * 0.06

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, pointer.x * 0.35, 2, dt)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, pointer.y * 0.25, 2, dt)
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={group} position={[desktop ? width * 0.22 : 0, 0, 0]} scale={desktop ? 0.85 : 0.62}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1, 0.34, 160, 24]} />
        <meshPhysicalMaterial
          color="#101012"
          metalness={0.95}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.1}
          iridescence={1}
          iridescenceIOR={1.4}
          iridescenceThicknessRange={[120, 680]}
          envMapIntensity={1.4}
        />
      </mesh>
      <Satellites />
    </group>
  )
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (wrap.current) io.observe(wrap.current)
    return () => {
      window.removeEventListener('pointermove', onMove)
      io.disconnect()
    }
  }, [])

  return (
    <div
      ref={wrap}
      className={`h-full w-full transition-opacity duration-[1800ms] ease-out ${ready ? 'opacity-100' : 'opacity-0'}`}
    >
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.25]}
        camera={{ position: [0, 0, 7], fov: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance', stencil: false }}
        onCreated={() => setReady(true)}
      >
        <color attach="background" args={['#09090a']} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 3]} intensity={1.6} />
        <pointLight position={[-4, -2, 2]} intensity={12} color={LIME} />

        <Centerpiece />
        <Sparkles count={36} scale={[12, 7, 5]} size={2.2} speed={0.35} opacity={0.55} color={LIME} />

        {/* Studio lighting built from light-formers: no HDR file to download */}
        <Environment resolution={128} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
            <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
            <Lightformer form="ring" color={LIME} intensity={6} rotation-y={Math.PI / 2} position={[-2, -1, -1]} scale={4} />
            <Lightformer form="rect" color={VIOLET} intensity={4} rotation-y={-Math.PI / 2} position={[5, 2, -2]} scale={[5, 2, 1]} />
            <Lightformer form="rect" intensity={1.5} position={[0, -4, 3]} scale={[10, 1, 1]} />
          </group>
        </Environment>
      </Canvas>
    </div>
  )
}
