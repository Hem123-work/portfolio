"use client"

import { motion } from "framer-motion"
import { RotateCcw, Github, Linkedin } from "lucide-react"
import { usePortfolio } from "../store"
import { profile } from "@/lib/portfolio-data"

export function TopBar() {
  const setActive = usePortfolio((s) => s.setActive)
  const active = usePortfolio((s) => s.active)

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="absolute left-0 right-0 top-0 z-30 flex items-start justify-between gap-3 p-4 sm:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.8)]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-teal-300/80">
            AI & Automation Terminal
          </span>
        </div>
        <h1 className="mt-1 font-mono text-lg sm:text-2xl font-semibold text-slate-100">
          {profile.name}
          <span className="ml-2 text-teal-400">▌</span>
        </h1>
        <p className="mt-0.5 text-[11px] sm:text-xs text-slate-400">
          {profile.role} · {profile.tagline}
        </p>
      </div>

      <div className="pointer-events-auto flex items-center gap-2">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex h-9 w-9 items-center justify-center rounded-md border border-slate-700/70 bg-slate-900/70 text-slate-300 backdrop-blur hover:border-teal-400/60 hover:text-teal-300 transition"
          aria-label="GitHub"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex h-9 w-9 items-center justify-center rounded-md border border-slate-700/70 bg-slate-900/70 text-slate-300 backdrop-blur hover:border-teal-400/60 hover:text-teal-300 transition"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <button
          onClick={() => setActive(null)}
          disabled={!active}
          className="flex h-9 items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-900/70 px-3 text-xs font-mono text-slate-300 backdrop-blur transition hover:border-amber-400/60 hover:text-amber-300 disabled:opacity-30 disabled:hover:border-slate-700/70 disabled:hover:text-slate-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">RESET VIEW</span>
        </button>
      </div>
    </motion.header>
  )
}
