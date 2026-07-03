"use client"

import { useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { InteractiveObject } from "./InteractiveObject"

/**
 * A pivoting desk lamp. Click → contact info overlay. The lamp head toggles
 * between dim and bright on hover for affordance, and shines a warm cone of
 * light onto the desk.
 */
export function DeskLamp() {
  const lightRef = useRef<THREE.SpotLight>(null!)
  const bulbRef = useRef<THREE.MeshStandardMaterial>(null!)
  const [bright, setBright] = useState(false)

  useFrame(() => {
    if (bulbRef.current) {
      const target = bright ? 3.0 : 1.4
      bulbRef.current.emissiveIntensity += (target - bulbRef.current.emissiveIntensity) * 0.15
    }
    if (lightRef.current) {
      const target = bright ? 8 : 4
      lightRef.current.intensity += (target - lightRef.current.intensity) * 0.15
    }
  })

  return (
    <InteractiveObject
      id="contact"
      position={[1.7, 0.99, -0.5]}
      labelOffset={0.7}
      hoverScale={1.05}
    >
      {/* Base */}
      <mesh castShadow position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.13, 0.15, 0.04, 24]} />
        <meshStandardMaterial color="#0e1320" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Lower arm */}
      <mesh castShadow position={[0, 0.2, 0]} rotation={[0, 0, 0.18]}>
        <cylinderGeometry args={[0.012, 0.012, 0.36, 10]} />
        <meshStandardMaterial color="#1a2030" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Joint */}
      <mesh position={[0.06, 0.38, 0]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#0a0e16" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Upper arm — angled over the desk */}
      <mesh castShadow position={[0.18, 0.42, 0]} rotation={[0, 0, -0.85]}>
        <cylinderGeometry args={[0.011, 0.011, 0.32, 10]} />
        <meshStandardMaterial color="#1a2030" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Joint 2 */}
      <mesh position={[0.31, 0.46, 0]}>
        <sphereGeometry args={[0.022, 12, 12]} />
        <meshStandardMaterial color="#0a0e16" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Head (cone shape, pointing down toward desk) */}
      <mesh castShadow position={[0.36, 0.40, 0]} rotation={[0, 0, Math.PI / 2 - 0.4]}>
        <coneGeometry args={[0.09, 0.14, 24, 1, true]} />
        <meshStandardMaterial color="#0e1320" metalness={0.6} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      {/* Bulb (emissive) */}
      <mesh position={[0.36, 0.34, 0]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial
          ref={bulbRef}
          color="#fff7e6"
          emissive="#fbbf24"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      {/* Actual light source */}
      <spotLight
        ref={lightRef}
        position={[0.36, 0.34, 0]}
        target-position={[0.6, -0.34, 0.2]}
        angle={0.55}
        penumbra={0.7}
        intensity={4}
        color="#fbbf24"
        distance={3}
        decay={1.4}
        castShadow
      />

      {/* Invisible hover sensor — bigger than geometry for easier targeting */}
      <mesh
        visible={false}
        position={[0.18, 0.25, 0]}
        onPointerOver={() => setBright(true)}
        onPointerOut={() => setBright(false)}
      >
        <boxGeometry args={[0.8, 0.6, 0.4]} />
      </mesh>
    </InteractiveObject>
  )
}
