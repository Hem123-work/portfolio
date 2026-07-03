"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { InteractiveObject } from "./InteractiveObject"

/** A glowing monitor on a stand, sitting on the desk. Click → projects terminal. */
export function Monitor() {
  const screenRef = useRef<THREE.MeshStandardMaterial>(null!)
  const scanRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (screenRef.current) {
      // gentle flicker
      screenRef.current.emissiveIntensity = 1.4 + Math.sin(t * 8) * 0.05 + Math.sin(t * 13.3) * 0.03
    }
    if (scanRef.current) {
      // scrolling scanline on the screen
      scanRef.current.position.y = (Math.sin(t * 0.6) * 0.5 + 0.5) * 0.7 - 0.05
    }
  })

  return (
    <InteractiveObject id="projects" position={[0, 0.99, -0.7]} labelOffset={0.95}>
      {/* Stand */}
      <mesh castShadow position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.18, 12]} />
        <meshStandardMaterial color="#0e1320" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[0, -0.12, 0]}>
        <boxGeometry args={[0.45, 0.025, 0.22]} />
        <meshStandardMaterial color="#0e1320" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Bezel */}
      <mesh castShadow position={[0, 0.27, 0]}>
        <boxGeometry args={[1.7, 1.0, 0.06]} />
        <meshStandardMaterial color="#0a0e16" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Screen panel (glowing teal) */}
      <mesh position={[0, 0.27, 0.032]}>
        <planeGeometry args={[1.58, 0.88]} />
        <meshStandardMaterial
          ref={screenRef}
          color="#021410"
          emissive="#14b8a6"
          emissiveIntensity={1.4}
          toneMapped={false}
        />
      </mesh>

      {/* Fake terminal text lines — emissive thin bars */}
      {[
        [0.18, -0.25, 0.9],
        [0.55, -0.10, 0.6],
        [0.32, 0.05, 0.75],
        [0.62, 0.20, 0.5],
        [0.45, 0.32, 0.65],
      ].map(([w, y, o], i) => (
        <mesh key={i} position={[-0.79 + w / 2, 0.27 + y, 0.034]}>
          <planeGeometry args={[w, 0.045]} />
          <meshStandardMaterial
            color="#5eead4"
            emissive="#5eead4"
            emissiveIntensity={1.2 * o}
            transparent
            opacity={0.85 * o}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Scanning line */}
      <mesh ref={scanRef} position={[0, 0.27, 0.036]}>
        <planeGeometry args={[1.5, 0.012]} />
        <meshStandardMaterial
          color="#a7f3d0"
          emissive="#a7f3d0"
          emissiveIntensity={1.5}
          transparent
          opacity={0.55}
          toneMapped={false}
        />
      </mesh>

      {/* Power LED */}
      <mesh position={[0.78, -0.18, 0.035]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      {/* Logo strip below bezel */}
      <mesh position={[0, -0.24, 0.03]}>
        <boxGeometry args={[0.3, 0.015, 0.02]} />
        <meshStandardMaterial color="#1a2030" metalness={0.6} roughness={0.4} />
      </mesh>
    </InteractiveObject>
  )
}
