"use client"

import { motion, AnimatePresence } from "framer-motion"
import { MousePointer2, Move, ZoomIn } from "lucide-react"
import { usePortfolio } from "../store"

const HINTS = [
  { icon: MousePointer2, label: "Click objects to inspect" },
  { icon: Move, label: "Drag to orbit" },
  { icon: ZoomIn, label: "Scroll to zoom" },
]

export function HintBar() {
  const active = usePortfolio((s) => s.active)

  return (
    <AnimatePresence>
      {!active && (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 pointer-events-none"
        >
          <div className="flex items-center gap-4 rounded-full border border-slate-700/60 bg-slate-950/70 px-5 py-2 backdrop-blur-md">
            {HINTS.map((h) => (
              <div key={h.label} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                <h.icon className="h-3.5 w-3.5 text-teal-400" />
                <span className="hidden sm:inline">{h.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
