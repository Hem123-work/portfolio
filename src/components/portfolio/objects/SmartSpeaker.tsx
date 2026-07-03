"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { InteractiveObject } from "./InteractiveObject"

/** Glowing smart-speaker orb on the desk. Click → automation & AI overlay. */
export function SmartSpeaker() {
  const ringRef = useRef<THREE.Mesh>(null!)
  const orbRef = useRef<THREE.Mesh>(null!)
  const haloRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ringRef.current) {
      ringRef.current.rotation.y = t * 0.4
      const m = ringRef.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 1.0 + Math.sin(t * 2.4) * 0.6
    }
    if (orbRef.current) {
      const m = orbRef.current.material as THREE.MeshStandardMaterial
      m.emissiveIntensity = 0.8 + Math.sin(t * 3.1) * 0.4
      orbRef.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.04)
    }
    if (haloRef.current) {
      const m = haloRef.current.material as THREE.MeshBasicMaterial
      m.opacity = 0.18 + (Math.sin(t * 2.4) * 0.5 + 0.5) * 0.25
      haloRef.current.scale.setScalar(1 + (Math.sin(t * 2.4) * 0.5 + 0.5) * 0.35)
    }
  })

  return (
    <InteractiveObject id="ai" position={[-0.55, 0.99, 0.4]} labelOffset={0.45} hoverScale={1.08}>
      {/* Base */}
      <mesh castShadow position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.08, 24]} />
        <meshStandardMaterial color="#0e1320" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* Fabric body */}
      <mesh castShadow position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.28, 32]} />
        <meshStandardMaterial color="#1a2030" roughness={0.85} />
      </mesh>
      {/* Glowing top orb */}
      <mesh ref={orbRef} position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.085, 24, 24]} />
        <meshStandardMaterial
          color="#0a0410"
          emissive="#ec4899"
          emissiveIntensity={0.9}
          toneMapped={false}
        />
      </mesh>
      {/* Rotating light ring */}
      <mesh ref={ringRef} position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.14, 0.012, 16, 64]} />
        <meshStandardMaterial
          color="#f9a8d4"
          emissive="#ec4899"
          emissiveIntensity={1.2}
          toneMapped={false}
        />
      </mesh>
      {/* Halo */}
      <mesh ref={haloRef} position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial
          color="#ec4899"
          transparent
          opacity={0.2}
          depthWrite={false}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Bottom LED strip */}
      <mesh position={[0, 0.085, 0]}>
        <torusGeometry args={[0.175, 0.005, 12, 48]} />
        <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
    </InteractiveObject>
  )
}
