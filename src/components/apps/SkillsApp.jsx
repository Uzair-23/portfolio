"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio-content";
import { Cpu, Terminal, Sparkles, CheckCircle2 } from "lucide-react";

/**
 * SkillsApp Component
 * Phase 5 – Content Integration
 *
 * Visual tech stack arsenal rendered with iOS pill badges.
 */
export default function SkillsApp() {
  const { profile } = portfolioData;

  return (
    <div className="scroll-area h-full overflow-y-auto px-4 pt-20 pb-28 font-sans tracking-tight text-white space-y-6">
      {/* Header Card */}
      <div className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-2xl bg-emerald-500/20 text-emerald-400">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Technical Arsenal
            </h2>
            <p className="text-xs text-neutral-400">
              Core languages, frameworks & AI platforms
            </p>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" />
          Proficiencies & Tools
        </h3>

        <div className="flex flex-wrap gap-2.5">
          {profile.skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2 rounded-full bg-neutral-800/90 px-4 py-2 text-sm font-medium text-white/90 border border-white/10 shadow-sm transition-all hover:bg-neutral-700/80 hover:border-emerald-400/40"
            >
              <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Engineering Competencies Callout */}
      <div className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-blue-400" />
          Architecture Strengths
        </h3>

        <div className="space-y-2 text-xs text-neutral-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Multi-tenant distributed rate limiting & session security</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Stateful agentic graph workflows (LangGraph / Python)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>High-concurrency event loops & WebSocket synchronization</span>
          </div>
        </div>
      </div>
    </div>
  );
}
