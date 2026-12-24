'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function Forms() {
  const group = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return
    const { x, y } = state.pointer
    g.rotation.y += delta * 0.12
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, y * 0.25, 3, delta)
    g.position.x = THREE.MathUtils.damp(g.position.x, x * 0.25, 3, delta)
    if (ringA.current) ringA.current.rotation.z += delta * 0.18
    if (ringB.current) ringB.current.rotation.x -= delta * 0.14
  })

  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[0.9, 0.22, 220, 32, 2, 3]} />
        <meshPhysicalMaterial color="#c9b08a" metalness={1} roughness={0.22} clearcoat={0.6} clearcoatRoughness={0.3} />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.75, 0.035, 24, 200]} />
        <meshPhysicalMaterial color="#e8d9bd" metalness={1} roughness={0.15} />
      </mesh>
      <mesh ref={ringB} rotation={[0, Math.PI / 3, Math.PI / 5]}>
        <torusGeometry args={[2.1, 0.018, 16, 200]} />
        <meshPhysicalMaterial color="#8c744f" metalness={1} roughness={0.35} />
      </mesh>
    </group>
  )
}

export default function Sculpture() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.15} />
      <spotLight position={[4, 6, 4]} angle={0.4} penumbra={1} intensity={60} color="#f3e3c4" />
      <Forms />
      <Sparkles count={60} scale={[7, 5, 3]} size={1.6} speed={0.25} color="#d5c9b7" opacity={0.5} />
      <ContactShadows position={[0, -2.3, 0]} opacity={0.5} scale={10} blur={2.6} far={4} color="#000000" />
      {/* Local light rig so reflections need no network HDR. */}
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#f6e6c8" position={[0, 4, -6]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#b49a72" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={2} color="#ffffff" position={[5, 1, 3]} scale={2.5} />
        <Lightformer form="rect" intensity={0.6} color="#302d29" position={[0, -4, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
    </Canvas>
  )
}
