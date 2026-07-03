"use client"

import dynamic from "next/dynamic"
import { Loader } from "./ui/Loader"
import { TopBar } from "./ui/TopBar"
import { HintBar } from "./ui/HintBar"
import { OverlayPanel } from "./ui/OverlayPanel"

// three.js must not run during SSR
const Scene = dynamic(() => import("./Scene").then((m) => m.Scene), { ssr: false })

export function Portfolio3D() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#06080f] text-slate-100">
      {/* 3D canvas */}
      <div className="absolute inset-0">
        <Scene />
      </div>

      {/* Vignette overlay for cinematic feel */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(6,8,15,0.6) 100%)",
        }}
      />

      {/* UI layers */}
      <Loader />
      <TopBar />
      <HintBar />
      <OverlayPanel />
    </div>
  )
}
