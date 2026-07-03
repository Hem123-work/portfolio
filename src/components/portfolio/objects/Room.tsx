"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

/**
 * The static "set": floor, two walls, ceiling trim, a desk, a chair, and
 * ambient floating dust particles. Procedural low-poly — no external models.
 */

const MAT = {
  floor: "#0b0f1a",
  wall: "#10162a",
  wallAccent: "#161d33",
  desk: "#1b2030",
  deskEdge: "#272e44",
  chair: "#171b29",
  baseboard: "#1d2336",
}

function Dust({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8
      arr[i * 3 + 1] = Math.random() * 3.5 + 0.2
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    const geom = ref.current.geometry
    const pos = geom.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < count; i++) {
      const baseY = (i * 0.137) % 3.5
      pos.setY(i, baseY + 0.3 + Math.sin(t * 0.3 + i) * 0.15)
    }
    pos.needsUpdate = true
    ref.current.rotation.y = t * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#5eead4"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  )
}

export function Room() {
  return (
    <group>
      {/* Floor */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial color={MAT.floor} roughness={0.85} metalness={0.1} />
      </mesh>

      {/* Floor grid accent — subtle teal lines */}
      <gridHelper
        args={[14, 28, "#16324a", "#0e1a2a"]}
        position={[0, 0.001, 0]}
      />

      {/* Back wall */}
      <mesh receiveShadow position={[0, 3, -3.2]}>
        <boxGeometry args={[14, 6, 0.1]} />
        <meshStandardMaterial color={MAT.wall} roughness={0.95} />
      </mesh>

      {/* Left wall */}
      <mesh receiveShadow position={[-4.5, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[6, 6, 0.1]} />
        <meshStandardMaterial color={MAT.wall} roughness={0.95} />
      </mesh>

      {/* Right wall */}
      <mesh receiveShadow position={[4.5, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[6, 6, 0.1]} />
        <meshStandardMaterial color={MAT.wallAccent} roughness={0.95} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[0, 0.1, -3.15]}>
        <boxGeometry args={[14, 0.2, 0.05]} />
        <meshStandardMaterial color={MAT.baseboard} />
      </mesh>
      <mesh position={[-4.45, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[6, 0.2, 0.05]} />
        <meshStandardMaterial color={MAT.baseboard} />
      </mesh>

      {/* Back wall accent strip — glowing teal horizontal line */}
      <mesh position={[0, 2.2, -3.15]}>
        <boxGeometry args={[5, 0.04, 0.02]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#2dd4bf"
          emissiveIntensity={1.6}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 1.0, -3.15]}>
        <boxGeometry args={[3.5, 0.02, 0.02]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={1.0}
          toneMapped={false}
        />
      </mesh>

      {/* === Desk === */}
      <group position={[0, 0, -1.0]}>
        {/* Top */}
        <mesh castShadow receiveShadow position={[0, 0.95, 0]}>
          <boxGeometry args={[4.4, 0.08, 1.8]} />
          <meshStandardMaterial color={MAT.desk} roughness={0.6} metalness={0.25} />
        </mesh>
        {/* Front edge highlight */}
        <mesh position={[0, 0.95, 0.92]}>
          <boxGeometry args={[4.4, 0.02, 0.02]} />
          <meshStandardMaterial color={MAT.deskEdge} />
        </mesh>
        {/* Legs */}
        {[
          [-2.05, 0.475, 0.8],
          [2.05, 0.475, 0.8],
          [-2.05, 0.475, -0.8],
          [2.05, 0.475, -0.8],
        ].map((p, i) => (
          <mesh key={i} castShadow position={p as [number, number, number]}>
            <boxGeometry args={[0.08, 0.95, 0.08]} />
            <meshStandardMaterial color={MAT.deskEdge} metalness={0.4} roughness={0.5} />
          </mesh>
        ))}
        {/* Cable tray under desk */}
        <mesh position={[0, 0.78, -0.8]}>
          <boxGeometry args={[3.8, 0.04, 0.18]} />
          <meshStandardMaterial color="#0d1018" />
        </mesh>
      </group>

      {/* === Chair (simple low-poly) === */}
      <group position={[0, 0, 0.4]}>
        {/* Seat */}
        <mesh castShadow position={[0, 0.55, 0]}>
          <boxGeometry args={[0.7, 0.08, 0.7]} />
          <meshStandardMaterial color={MAT.chair} roughness={0.7} />
        </mesh>
        {/* Back rest */}
        <mesh castShadow position={[0, 1.0, 0.32]}>
          <boxGeometry args={[0.7, 0.85, 0.06]} />
          <meshStandardMaterial color={MAT.chair} roughness={0.7} />
        </mesh>
        {/* Post */}
        <mesh castShadow position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.5, 12]} />
          <meshStandardMaterial color="#0e1320" metalness={0.6} roughness={0.4} />
        </mesh>
        {/* Base (5-star approximation) */}
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2
          return (
            <mesh
              key={i}
              castShadow
              position={[Math.cos(a) * 0.22, 0.04, Math.sin(a) * 0.22]}
              rotation={[0, -a, 0]}
            >
              <boxGeometry args={[0.45, 0.04, 0.06]} />
              <meshStandardMaterial color="#0e1320" metalness={0.6} roughness={0.4} />
            </mesh>
          )
        })}
      </group>

      <Dust />
    </group>
  )
}
