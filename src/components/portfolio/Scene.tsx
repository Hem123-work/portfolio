"use client"

import { Suspense, useRef, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, ContactShadows, AdaptiveDpr, BakeShadows } from "@react-three/drei"
import * as THREE from "three"
import { Room } from "./objects/Room"
import { Monitor } from "./objects/Monitor"
import { ServerRack } from "./objects/ServerRack"
import { Tablet } from "./objects/Tablet"
import { SmartSpeaker } from "./objects/SmartSpeaker"
import { DeskLamp } from "./objects/DeskLamp"
import { usePortfolio, CAMERA_VIEWS, DEFAULT_VIEW } from "./store"

/** Lerp the camera + OrbitControls target toward the active view. */
function CameraRig({ controlsRef }: { controlsRef: React.RefObject<any> }) {
  const active = usePortfolio((s) => s.active)
  const { camera } = useThree()
  const goalPos = useRef(new THREE.Vector3(...DEFAULT_VIEW.pos))
  const goalTarget = useRef(new THREE.Vector3(...DEFAULT_VIEW.target))

  useEffect(() => {
    const v = active ? CAMERA_VIEWS[active] : DEFAULT_VIEW
    goalPos.current.set(...v.pos)
    goalTarget.current.set(...v.target)
  }, [active])

  useFrame(() => {
    camera.position.lerp(goalPos.current, 0.07)
    if (controlsRef.current) {
      controlsRef.current.target.lerp(goalTarget.current, 0.07)
      controlsRef.current.update()
    }
  })

  return null
}

function SceneContents() {
  const controlsRef = useRef<any>(null)
  const active = usePortfolio((s) => s.active)
  const setActive = usePortfolio((s) => s.setActive)

  return (
    <>
      {/* Background + fog */}
      <color attach="background" args={["#06080f"]} />
      <fog attach="fog" args={["#06080f", 6, 14]} />

      {/* === Lighting === */}
      <ambientLight intensity={0.18} color="#3a4a6a" />
      {/* Key light from ceiling */}
      <directionalLight
        position={[3, 6, 2]}
        intensity={0.55}
        color="#cfd8ff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
      />
      {/* Warm fill from lamp area */}
      <pointLight position={[1.7, 1.4, -0.5]} intensity={0.5} color="#fbbf24" distance={5} decay={2} />
      {/* Teal accent from monitor */}
      <pointLight position={[0, 1.4, -0.7]} intensity={0.6} color="#14b8a6" distance={4} decay={2} />
      {/* Magenta accent from speaker */}
      <pointLight position={[-0.55, 1.4, 0.4]} intensity={0.4} color="#ec4899" distance={3} decay={2} />
      {/* Green from tablet */}
      <pointLight position={[1.0, 1.2, 0.2]} intensity={0.35} color="#10b981" distance={3} decay={2} />

      <CameraRig controlsRef={controlsRef} />

      <Suspense fallback={null}>
        <Room />
        <Monitor />
        <ServerRack />
        <Tablet />
        <SmartSpeaker />
        <DeskLamp />
      </Suspense>

      {/* Soft contact shadows under furniture */}
      <ContactShadows
        position={[0, 0.012, 0]}
        scale={10}
        far={4}
        blur={2.4}
        opacity={0.55}
        color="#000000"
      />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        minDistance={1.5}
        maxDistance={7}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 - 0.05}
        minAzimuthAngle={-Math.PI / 2.2}
        maxAzimuthAngle={Math.PI / 2.2}
        enabled={!active}
        makeDefault
      />

      {/* Click on empty space → deselect */}
      <mesh
        position={[0, -1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={() => setActive(null)}
        visible={false}
      >
        <planeGeometry args={[40, 40]} />
      </mesh>
    </>
  )
}

export function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: DEFAULT_VIEW.pos, fov: 42, near: 0.1, far: 50 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onPointerMissed={() => usePortfolio.getState().setActive(null)}
    >
      <AdaptiveDpr pixelated={false} />
      <BakeShadows />
      <SceneContents />
    </Canvas>
  )
}
