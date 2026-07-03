"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Mail, Phone, MapPin, Github, Linkedin, GraduationCap, Sparkles, Terminal, Database as DbIcon, ChartBar, Bot } from "lucide-react"
import { usePortfolio } from "../store"
import {
  profile,
  projects,
  databases,
  tools,
  aiSkills,
  education,
  languages,
  softSkills,
  achievements,
  programmingSkills,
  type SectionId,
} from "@/lib/portfolio-data"

const TITLES: Record<SectionId, { title: string; sub: string; icon: any; accent: string }> = {
  projects: { title: "Academic Projects", sub: "// monitor.terminal — project logs", icon: Terminal, accent: "teal" },
  database: { title: "Databases & Tools", sub: "// server.rack — storage layer", icon: DbIcon, accent: "amber" },
  data: { title: "Data Analysis", sub: "// tablet.dashboard — insights feed", icon: ChartBar, accent: "emerald" },
  ai: { title: "Automation & AI", sub: "// assistant.core — skills module", icon: Bot, accent: "pink" },
  contact: { title: "Contact & Links", sub: "// lamp.beacon — reach out", icon: Sparkles, accent: "amber" },
}

const ACCENT_CLASSES: Record<string, { text: string; border: string; bg: string; dot: string }> = {
  teal: { text: "text-teal-300", border: "border-teal-400/40", bg: "bg-teal-500/10", dot: "bg-teal-400" },
  amber: { text: "text-amber-300", border: "border-amber-400/40", bg: "bg-amber-500/10", dot: "bg-amber-400" },
  emerald: { text: "text-emerald-300", border: "border-emerald-400/40", bg: "bg-emerald-500/10", dot: "bg-emerald-400" },
  pink: { text: "text-pink-300", border: "border-pink-400/40", bg: "bg-pink-500/10", dot: "bg-pink-400" },
}

export function OverlayPanel() {
  const active = usePortfolio((s) => s.active)
  const setActive = usePortfolio((s) => s.setActive)

  return (
    <AnimatePresence mode="wait">
      {active && (
        <motion.div
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 z-30 flex items-end sm:items-stretch sm:justify-end pointer-events-none"
        >
          {/* Dim backdrop (click to close) */}
          <div
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] pointer-events-auto"
            onClick={() => setActive(null)}
          />

          <motion.aside
            initial={{ y: 60, opacity: 0, x: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 240 }}
            className="pointer-events-auto relative flex w-full sm:max-w-md lg:max-w-lg flex-col border-t sm:border-t-0 sm:border-l border-slate-700/60 bg-slate-950/95 max-h-[80vh] sm:max-h-none sm:h-full"
          >
            <PanelHeader section={active} onClose={() => setActive(null)} />
            <div className="flex-1 overflow-y-auto custom-scroll px-5 pb-8 pt-4">
              {active === "projects" && <ProjectsContent />}
              {active === "database" && <DatabaseContent />}
              {active === "data" && <DataContent />}
              {active === "ai" && <AIContent />}
              {active === "contact" && <ContactContent />}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function PanelHeader({ section, onClose }: { section: SectionId; onClose: () => void }) {
  const meta = TITLES[section]
  const acc = ACCENT_CLASSES[meta.accent]
  const Icon = meta.icon
  return (
    <div className={`flex items-center justify-between border-b ${acc.border} px-5 py-4`}>
      <div className="flex items-center gap-3">
        <div className={`flex h-9 w-9 items-center justify-center rounded-md ${acc.bg} ${acc.text}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <h2 className="font-mono text-sm font-semibold text-slate-100">{meta.title}</h2>
          <p className="font-mono text-[10px] text-slate-500">{meta.sub}</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-700/60 text-slate-400 hover:border-slate-500 hover:text-slate-200 transition"
        aria-label="Close panel"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

/* ---------- Projects ---------- */
function ProjectsContent() {
  return (
    <div className="space-y-4">
      {projects.map((p, i) => (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * i }}
          className="rounded-lg border border-slate-800 bg-slate-900/60 p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-mono text-sm font-semibold text-teal-200">{p.title}</h3>
            <span className="font-mono text-[10px] text-slate-600">0{i + 1}</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <span
                key={s}
                className="rounded border border-teal-400/30 bg-teal-500/10 px-1.5 py-0.5 font-mono text-[10px] text-teal-200"
              >
                {s}
              </span>
            ))}
          </div>
          <ul className="mt-3 space-y-1.5">
            {p.points.map((pt, j) => (
              <li key={j} className="flex gap-2 text-[12px] leading-relaxed text-slate-300">
                <span className="mt-1.5 inline-block h-1 w-1 flex-none rounded-full bg-teal-400" />
                {pt}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- Database ---------- */
function DatabaseContent() {
  return (
    <div className="space-y-6">
      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-amber-300">Databases</h3>
        <div className="space-y-2">
          {databases.map((d) => (
            <div key={d.name} className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-slate-100">{d.name}</span>
                <span className="rounded border border-amber-400/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-200">
                  {d.level}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-400">{d.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-amber-300">Tools</h3>
        <div className="grid grid-cols-2 gap-2">
          {tools.map((t) => (
            <div
              key={t.name}
              className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 transition hover:border-amber-400/40"
            >
              <div className="font-mono text-xs text-slate-200">{t.name}</div>
              <p className="mt-1 text-[10px] text-slate-500">{t.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-amber-300">Programming</h3>
        <div className="space-y-2.5">
          {programmingSkills.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between font-mono text-[11px] text-slate-300">
                <span>{s.name}</span>
                <span className="text-slate-500">{s.level}%</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 to-teal-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${s.level}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ---------- Data ---------- */
function DataContent() {
  const bars = [42, 68, 55, 81, 73, 90, 64, 78, 86, 70]
  const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O"]
  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
        <h3 className="font-mono text-sm font-semibold text-emerald-200">Excel Data Analysis Project</h3>
        <p className="mt-1 text-[12px] text-slate-300">
          Analyzed structured datasets using Microsoft Excel to surface actionable business insights. Generated
          summary reports with formulas, filtering, sorting, and data visualization techniques.
        </p>
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-slate-400">REVENUE TREND · FY</span>
          <span className="font-mono text-[10px] text-emerald-300">▲ 12.4%</span>
        </div>
        <div className="mt-4 flex h-32 items-end justify-between gap-1">
          {bars.map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <motion.div
                className="w-full rounded-t bg-gradient-to-t from-emerald-600 to-emerald-300"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
              />
              <span className="font-mono text-[9px] text-slate-500">{months[i]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { k: "Rows", v: "12.4K" },
          { k: "Pivots", v: "8" },
          { k: "Dashboards", v: "3" },
        ].map((s) => (
          <div key={s.k} className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-center">
            <div className="font-mono text-base text-emerald-300">{s.v}</div>
            <div className="font-mono text-[10px] text-slate-500">{s.k}</div>
          </div>
        ))}
      </div>

      <div>
        <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-emerald-300">Techniques Applied</h4>
        <div className="flex flex-wrap gap-1.5">
          {["VLOOKUP", "Pivot Tables", "Conditional Formatting", "Charts", "Filtering", "Sorting", "Formulas"].map(
            (t) => (
              <span
                key={t}
                className="rounded border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-200"
              >
                {t}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------- AI ---------- */
function AIContent() {
  return (
    <div className="space-y-5">
      {/* Mock chat preview */}
      <div className="rounded-lg border border-pink-500/30 bg-slate-900/60 p-4">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-pink-400" />
          <span className="font-mono text-[11px] text-pink-300">assistant.online</span>
        </div>
        <div className="space-y-2 py-3">
          <div className="ml-auto w-fit max-w-[80%] rounded-lg rounded-br-sm bg-slate-800 px-3 py-1.5 text-[12px] text-slate-200">
            Automate my morning email triage.
          </div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="w-fit max-w-[85%] rounded-lg rounded-bl-sm bg-pink-500/15 px-3 py-1.5 text-[12px] text-pink-100"
          >
            On it. Classifying by sender priority, tagging spam with ML, and drafting 3 replies for review.
            <span className="ml-1 inline-block h-3 w-1.5 animate-pulse bg-pink-300 align-middle" />
          </motion.div>
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-pink-300">Specializations</h3>
        <div className="space-y-2">
          {aiSkills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              className="rounded-lg border border-slate-800 bg-slate-900/60 p-3 transition hover:border-pink-400/40"
            >
              <div className="font-mono text-sm text-pink-200">{s.name}</div>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-pink-300">Currently Exploring</h3>
        <div className="flex flex-wrap gap-1.5">
          {["Generative AI", "Agentic AI", "Prompt Engineering", "LLM Pipelines"].map((t) => (
            <span
              key={t}
              className="rounded border border-pink-400/30 bg-pink-500/10 px-1.5 py-0.5 font-mono text-[10px] text-pink-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- Contact ---------- */
function ContactContent() {
  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-amber-400/30 bg-amber-500/5 p-4">
        <h3 className="font-mono text-base font-semibold text-amber-200">{profile.name}</h3>
        <p className="mt-1 text-[12px] text-slate-300">{profile.role}</p>
        <p className="text-[11px] text-slate-400">{profile.tagline}</p>
      </div>

      <div className="space-y-2">
        <ContactRow icon={MapPin} label="Location" value={profile.location} />
        <ContactRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
        <ContactRow icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
        >
          <Linkedin className="h-4 w-4" /> LinkedIn
        </a>
      </div>

      <div>
        <h4 className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-amber-300">
          <GraduationCap className="h-3.5 w-3.5" /> Education
        </h4>
        <div className="space-y-2">
          {education.map((e) => (
            <div key={e.degree} className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="text-[12px] font-medium text-slate-100">{e.degree}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{e.school}</div>
              <div className="mt-0.5 font-mono text-[10px] text-amber-300/80">{e.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">Languages</h4>
          <div className="space-y-1">
            {languages.map((l) => (
              <div key={l.name} className="flex justify-between text-[11px]">
                <span className="text-slate-200">{l.name}</span>
                <span className="text-slate-500">{l.level}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">Soft Skills</h4>
          <div className="flex flex-wrap gap-1">
            {softSkills.map((s) => (
              <span
                key={s}
                className="rounded border border-slate-700 bg-slate-900/60 px-1.5 py-0.5 text-[10px] text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h4 className="mb-2 font-mono text-[11px] uppercase tracking-wider text-amber-300">Achievements</h4>
        <ul className="space-y-1.5">
          {achievements.map((a, i) => (
            <li key={i} className="flex gap-2 text-[11px] text-slate-300">
              <span className="mt-1.5 inline-block h-1 w-1 flex-none rounded-full bg-amber-400" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: any
  label: string
  value: string
  href?: string
}) {
  const inner = (
    <>
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-amber-500/10 text-amber-300">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">{label}</div>
        <div className="truncate text-[13px] text-slate-100">{value}</div>
      </div>
    </>
  )
  return href ? (
    <a
      href={href}
      className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5 transition hover:border-amber-400/50"
    >
      {inner}
    </a>
  ) : (
    <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-2.5">
      {inner}
    </div>
  )
}
