"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { InteractiveObject } from "./InteractiveObject"

/** Tablet leaning on a stand showing a data chart. Click → data analysis overlay. */
export function Tablet() {
  const barRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    barRefs.current.forEach((m, i) => {
      if (!m) return
      const base = 0.05 + (i % 5) * 0.025
      const h = base + Math.abs(Math.sin(t * 1.2 + i * 0.5)) * 0.18
      m.scale.y = h / 0.05
      m.position.y = -0.05 + h / 2
    })
  })

  // Tablet is tilted toward the viewer
  return (
    <InteractiveObject id="data" position={[1.0, 0.99, 0.2]} labelOffset={0.55} hoverScale={1.05}>
      <group rotation={[-0.18, -0.35, 0]} position={[0, 0.04, 0]}>
        {/* Body */}
        <mesh castShadow>
          <boxGeometry args={[0.85, 0.55, 0.03]} />
          <meshStandardMaterial color="#0a0e16" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* Screen */}
        <mesh position={[0, 0, 0.016]}>
          <planeGeometry args={[0.78, 0.48]} />
          <meshStandardMaterial
            color="#021410"
            emissive="#10b981"
            emissiveIntensity={0.9}
            toneMapped={false}
          />
        </mesh>

        {/* Title bar */}
        <mesh position={[0, 0.18, 0.018]}>
          <planeGeometry args={[0.7, 0.04]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>

        {/* Animated bar chart */}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = -0.3 + i * 0.075
          return (
            <mesh
              key={i}
              ref={(el) => {
                barRefs.current[i] = el
              }}
              position={[x, 0.0, 0.02]}
            >
              <boxGeometry args={[0.04, 0.05, 0.005]} />
              <meshStandardMaterial
                color="#6ee7b7"
                emissive="#6ee7b7"
                emissiveIntensity={1.2}
                toneMapped={false}
              />
            </mesh>
          )
        })}

        {/* Axis line */}
        <mesh position={[0, -0.08, 0.019]}>
          <planeGeometry args={[0.7, 0.005]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={1.0} toneMapped={false} />
        </mesh>

        {/* Camera dot + speaker dot */}
        <mesh position={[0, -0.24, 0.016]}>
          <circleGeometry args={[0.005, 8]} />
          <meshStandardMaterial color="#1a2030" />
        </mesh>
      </group>

      {/* Small stand/holder */}
      <mesh position={[0, -0.02, 0.18]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.3, 0.02, 0.15]} />
        <meshStandardMaterial color="#1a2030" metalness={0.5} roughness={0.5} />
      </mesh>
    </InteractiveObject>
  )
}
