"use client"

import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { InteractiveObject } from "./InteractiveObject"

/** A mini server rack beside the desk with blinking LEDs. Click → databases & tools. */
export function ServerRack() {
  const ledsRef = useRef<THREE.Group>(null!)

  // Pre-generate LED positions / blink phases so we don't re-randomize every frame.
  const leds = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const row = Math.floor(i / 4)
        const col = i % 4
        return {
          x: -0.18 + col * 0.12,
          y: -0.55 + row * 0.18,
          color: i % 5 === 0 ? "#fbbf24" : i % 7 === 0 ? "#ec4899" : "#34d399",
          phase: Math.random() * Math.PI * 2,
          speed: 1.5 + Math.random() * 3,
        }
      }),
    []
  )

  useFrame((state) => {
    if (!ledsRef.current) return
    const t = state.clock.elapsedTime
    ledsRef.current.children.forEach((child, i) => {
      const m = (child as THREE.Mesh).material as THREE.MeshStandardMaterial
      if (!m) return
      const led = leds[i]
      const pulse = (Math.sin(t * led.speed + led.phase) * 0.5 + 0.5)
      m.emissiveIntensity = 0.4 + pulse * 2.4
      m.opacity = 0.55 + pulse * 0.45
    })
  })

  // 5 server units
  const units = [0, 1, 2, 3, 4]

  return (
    <InteractiveObject id="database" position={[-2.05, 0.99, -0.6]} labelOffset={1.3} hoverScale={1.04}>
      {/* Cabinet body */}
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.85, 1.85, 0.7]} />
        <meshStandardMaterial color="#0e1320" metalness={0.55} roughness={0.45} />
      </mesh>
      {/* Side rails */}
      <mesh position={[-0.46, 0.45, 0.05]}>
        <boxGeometry args={[0.04, 1.85, 0.78]} />
        <meshStandardMaterial color="#1a2030" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.46, 0.45, 0.05]}>
        <boxGeometry args={[0.04, 1.85, 0.78]} />
        <meshStandardMaterial color="#1a2030" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Server units with vents + slot faces */}
      {units.map((u) => {
        const y = -0.32 + u * 0.36
        return (
          <group key={u} position={[0, y, 0.36]}>
            {/* Face plate */}
            <mesh>
              <boxGeometry args={[0.78, 0.28, 0.02]} />
              <meshStandardMaterial color="#171c2c" metalness={0.4} roughness={0.6} />
            </mesh>
            {/* Vent slits */}
            {[-0.2, -0.1, 0, 0.1].map((vx, i) => (
              <mesh key={i} position={[vx + 0.05, 0.04, 0.012]}>
                <boxGeometry args={[0.06, 0.005, 0.005]} />
                <meshStandardMaterial color="#0a0e16" />
              </mesh>
            ))}
            {/* Handle */}
            <mesh position={[0.32, 0, 0.015]}>
              <boxGeometry args={[0.04, 0.18, 0.025]} />
              <meshStandardMaterial color="#0a0e16" metalness={0.5} roughness={0.4} />
            </mesh>
          </group>
        )
      })}

      {/* LED grid on top area */}
      <group ref={ledsRef} position={[0, 0.85, 0.36]}>
        {leds.map((l, i) => (
          <mesh key={i} position={[l.x, l.y, 0.01]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <meshStandardMaterial
              color={l.color}
              emissive={l.color}
              emissiveIntensity={1.5}
              transparent
              opacity={0.9}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      {/* Bottom cable bundle */}
      <mesh position={[0, -0.55, 0.35]}>
        <boxGeometry args={[0.5, 0.04, 0.06]} />
        <meshStandardMaterial color="#0a0e16" />
      </mesh>
      {[-0.15, -0.05, 0.05, 0.15].map((x, i) => (
        <mesh key={i} position={[x, -0.6, 0.4]}>
          <cylinderGeometry args={[0.008, 0.008, 0.18, 6]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#1e293b" : "#3f1d1d"} />
        </mesh>
      ))}
    </InteractiveObject>
  )
}
