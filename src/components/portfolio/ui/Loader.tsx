"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { usePortfolio } from "../store"

const LINES = [
  "$ boot --target portfolio.terminal",
  "> initializing 3D scene ............. [ OK ]",
  "> loading low-poly assets ........... [ OK ]",
  "> calibrating camera rig ............ [ OK ]",
  "> spawning interactive objects ...... [ OK ]",
  "> linking resume data nodes ......... [ OK ]",
  "> system ready. click any object to begin.",
]

export function Loader() {
  const loaded = usePortfolio((s) => s.loaded)
  const setLoaded = usePortfolio((s) => s.setLoaded)
  const [count, setCount] = useState(0)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i += 1
      if (i <= LINES.length) {
        setCount(i)
      } else {
        clearInterval(interval)
        const t = setTimeout(() => setLoaded(true), 500)
        return () => clearTimeout(t)
      }
    }, 240)
    return () => clearInterval(interval)
  }, [setLoaded])

  const shown = LINES.slice(0, count)
  const progress = Math.round((count / LINES.length) * 100)

  return (
    <AnimatePresence>
      {!loaded && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-[#06080f] px-6"
        >
          <div className="w-full max-w-xl font-mono text-xs sm:text-sm">
            <div className="mb-4 flex items-center gap-2 text-teal-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
              <span>portfolio.terminal — boot sequence</span>
            </div>
            <div className="space-y-1 min-h-[180px]">
              {shown.map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={
                    l.startsWith("$")
                      ? "text-amber-300"
                      : l.includes("ready")
                        ? "text-teal-200 font-semibold"
                        : "text-slate-400"
                  }
                >
                  {l}
                </motion.div>
              ))}
            </div>
            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-amber-400"
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>
            <div className="mt-2 text-right text-[10px] text-slate-500">{progress}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
