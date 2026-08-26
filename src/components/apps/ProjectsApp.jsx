"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio-content";
import { Sparkles, ExternalLink } from "lucide-react";

const GITHUB_SVG_PATH =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

/**
 * ProjectsApp Component
 * Phase 5 – Content Integration
 *
 * Details technical engineering case studies and architectures.
 */
export default function ProjectsApp() {
  const { projects } = portfolioData;

  return (
    <div className="scroll-area h-full overflow-y-auto px-4 pt-20 pb-28 font-sans tracking-tight text-white">
      {/* Header section */}
      <div className="mb-6 px-1">
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Featured Projects
        </h2>
        <p className="mt-1 text-xs text-neutral-400">
          Autonomous multi-agent pipelines & distributed systems
        </p>
      </div>

      {/* Project Cards */}
      <div className="space-y-6">
        {projects.map((proj) => (
          <article
            key={proj.id}
            className="rounded-3xl bg-neutral-900/60 p-6 backdrop-blur-xl border border-white/10 shadow-xl space-y-4 transition-all hover:border-white/20"
          >
            {/* Title & Tagline */}
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                {proj.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-blue-400">
                {proj.tagline}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-neutral-300 leading-relaxed">
              {proj.description}
            </p>

            {/* Key Metrics / Highlights */}
            {proj.metrics && proj.metrics.length > 0 && (
              <div className="space-y-1.5 rounded-2xl bg-white/5 p-3 border border-white/10">
                {proj.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs font-medium text-emerald-400"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-neutral-800/80 px-3 py-1 text-xs font-medium text-neutral-200 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* View Repository Button */}
            {proj.githubUrl && (
              <div className="pt-2">
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/10 py-2.5 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20 active:scale-[0.98] border border-white/15 shadow-sm"
                >
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-white"
                  >
                    <path d={GITHUB_SVG_PATH} />
                  </svg>
                  <span>View Repository</span>
                  <ExternalLink className="h-3.5 w-3.5 text-neutral-400" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
