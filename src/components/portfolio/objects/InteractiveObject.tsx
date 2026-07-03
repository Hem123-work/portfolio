"use client"

import { useRef, useState, type ReactNode } from "react"
import { useFrame, type ThreeEvent } from "@react-three/fiber"
import { Html } from "@react-three/drei"
import * as THREE from "three"
import { usePortfolio } from "../store"
import type { SectionId } from "@/lib/portfolio-data"

const LABELS: Record<SectionId, string> = {
  projects: "Academic Projects",
  database: "Databases & Tools",
  data: "Data Analysis",
  ai: "Automation & AI",
  contact: "Contact & Links",
}

/**
 * Wraps a 3D object with hover + click behaviour that ties into the global
 * portfolio store. Children should be centered at the group's origin.
 */
export function InteractiveObject({
  id,
  position,
  hoverScale = 1.06,
  children,
  labelOffset = 0.15,
}: {
  id: SectionId
  position: [number, number, number]
  hoverScale?: number
  children: ReactNode
  labelOffset?: number
}) {
  const groupRef = useRef<THREE.Group>(null!)
  const [hovered, setHovered] = useState(false)
  const setActive = usePortfolio((s) => s.setActive)
  const setHoveredStore = usePortfolio((s) => s.setHovered)
  const active = usePortfolio((s) => s.active)
  const anyHovered = usePortfolio((s) => s.hovered)

  const isActive = active === id
  const dimmed = anyHovered !== null && anyHovered !== id && !isActive

  useFrame(() => {
    if (!groupRef.current) return
    const target = hovered || isActive ? hoverScale : 1
    const s = groupRef.current.scale
    s.x += (target - s.x) * 0.18
    s.y += (target - s.y) * 0.18
    s.z += (target - s.z) * 0.18
    // Subtle dim when another object is being hovered
    groupRef.current.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = (obj as THREE.Mesh).material as THREE.MeshStandardMaterial
        if (m && m.emissiveIntensity !== undefined && !m.userData.preserveEmissive) {
          const base = (m.userData.baseEmissive as number) ?? m.emissiveIntensity
          if (m.userData.baseEmissive === undefined) {
            m.userData.baseEmissive = base
          }
          const goal = dimmed ? base * 0.35 : base
          m.emissiveIntensity += (goal - m.emissiveIntensity) * 0.12
        }
      }
    })
  })

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setHovered(true)
    setHoveredStore(id)
    document.body.style.cursor = "pointer"
  }
  const onOut = () => {
    setHovered(false)
    setHoveredStore(null)
    document.body.style.cursor = "auto"
  }
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    setActive(id)
  }

  return (
    <group position={position}>
      <group
        ref={groupRef}
        onPointerOver={onOver}
        onPointerOut={onOut}
        onClick={onClick}
      >
        {children}
      </group>

      {(hovered || isActive) && (
        <Html
          position={[0, labelOffset, 0]}
          center
          distanceFactor={6}
          zIndexRange={[40, 0]}
          pointerEvents="none"
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              pointerEvents: "none",
              transform: "translateY(-100%)",
              whiteSpace: "nowrap",
            }}
            className="px-2.5 py-1 rounded-md text-[11px] font-mono tracking-wide bg-[#0a0f1c]/85 text-teal-200 border border-teal-400/40 shadow-lg shadow-teal-500/20"
          >
            <span className="text-teal-400/60 mr-1.5">▸</span>
            {LABELS[id]}
          </div>
        </Html>
      )}
    </group>
  )
}
