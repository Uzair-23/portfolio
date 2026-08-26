"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio-content";
import { ShieldCheck, Bot, Server, Cloud, GraduationCap } from "lucide-react";

/**
 * AboutApp Component
 * Phase 5 – Content Integration
 *
 * Professional background, engineering philosophy, and applied AI focus.
 */
export default function AboutApp() {
  const { profile } = portfolioData;

  return (
    <div className="scroll-area h-full overflow-y-auto px-4 pt-20 pb-28 font-sans tracking-tight text-white space-y-6">
      {/* Profile Card */}
      <div className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/20 bg-neutral-800">
            <img
              src="/uzair-photo.png"
              alt={profile.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-purple-300">
              {profile.headline}
            </p>
          </div>
        </div>

        <p className="text-sm text-neutral-300 leading-relaxed pt-2 border-t border-white/10">
          {profile.bio}
        </p>
      </div>

      {/* Education Card */}
      <div className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-purple-400" />
          Education
        </h3>
        <div className="rounded-2xl bg-white/5 p-4 border border-white/5 space-y-1">
          <h4 className="text-sm font-semibold text-white">
            B.Tech in Information Technology
          </h4>
          <p className="text-xs text-neutral-300">
            K.J. Somaiya College of Engineering, Mumbai
          </p>
        </div>
      </div>

      {/* Engineering Focus Highlights */}
      <div className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400">
          Core Engineering Pillars
        </h3>

        <div className="space-y-3">
          {/* Pillar 1 */}
          <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-3.5 border border-white/5">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 shrink-0">
              <Server className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white">
                Scalable Backend Systems
              </h4>
              <p className="text-xs text-neutral-300 mt-0.5 leading-relaxed">
                Architecting high-throughput microservices, sub-12ms Redis cache layers, and distributed rate limiters in Python & TypeScript.
              </p>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-3.5 border border-white/5">
            <div className="p-2 rounded-xl bg-pink-500/20 text-pink-400 shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white">
                Autonomous Multi-Agent Pipelines
              </h4>
              <p className="text-xs text-neutral-300 mt-0.5 leading-relaxed">
                Building multi-agent orchestration pipelines with LangGraph & Gemini API for automated incident investigation and triage.
              </p>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-3.5 border border-white/5">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 shrink-0">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white">
                Deterministic AI Safety Layers
              </h4>
              <p className="text-xs text-neutral-300 mt-0.5 leading-relaxed">
                Enforcing strict validation guardrails, schema enforcement, and zero-hallucination deterministic policies for LLM outputs.
              </p>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="flex items-start gap-3 rounded-2xl bg-white/5 p-3.5 border border-white/5">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <Cloud className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white">
                Cloud-Native Reliability
              </h4>
              <p className="text-xs text-neutral-300 mt-0.5 leading-relaxed">
                Containerized workflows with Docker, robust reverse proxying via Nginx, and cloud deployments on AWS EC2.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

