"use client";

import React from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft } from "lucide-react";
import ProjectsApp from "@/components/apps/ProjectsApp";
import AboutApp from "@/components/apps/AboutApp";
import SkillsApp from "@/components/apps/SkillsApp";

/**
 * AppContainer Component
 * Phase 5 – Content Integration
 *
 * Full-screen container that renders dedicated modular app components
 * with shared layout morphing and the signature iOS Home Indicator.
 *
 * @param {Object} props
 * @param {Object} props.app - The active app metadata
 * @param {Function} props.closeApp - Callback to close the app and return to grid
 */
export default function AppContainer({ app, closeApp }) {
  if (!app) return null;

  const renderAppContent = () => {
    switch (app.id) {
      case "projects":
        return <ProjectsApp />;
      case "about":
        return <AboutApp />;
      case "skills":
        return <SkillsApp />;
      default:
        return (
          <div className="p-6 text-center text-xs text-white/70">
            {app.name} content coming soon.
          </div>
        );
    }
  };

  return (
    <motion.div
      layoutId={`app-window-${app.id}`}
      transition={{ type: "spring", stiffness: 350, damping: 30 }}
      className="absolute inset-0 z-50 flex flex-col justify-between overflow-hidden bg-neutral-950/95 text-white backdrop-blur-3xl shadow-2xl md:rounded-[34px]"
    >
      {/* ── App Top Navigation Header ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, delay: 0.1 }}
        className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between border-b border-white/10 bg-neutral-950/70 px-4 pt-8 pb-3 backdrop-blur-xl"
      >
        <button
          type="button"
          onClick={closeApp}
          className="flex items-center gap-1 text-xs font-medium text-blue-400 active:opacity-70 transition-opacity cursor-pointer"
          aria-label="Back to Home Screen"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Home</span>
        </button>

        <h1 className="text-sm font-semibold text-white tracking-tight">
          {app.name}
        </h1>

        <button
          type="button"
          onClick={closeApp}
          className="h-7 w-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 active:bg-white/20 transition-colors cursor-pointer"
          aria-label="Close App"
        >
          <X className="h-4 w-4" />
        </button>
      </motion.div>

      {/* ── Scrollable App Content Area ───────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, delay: 0.15 }}
        className="h-full w-full overflow-hidden"
      >
        {renderAppContent()}
      </motion.div>

      {/* ── iOS "Go Back" Home Indicator ─────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pb-2 pt-1 flex flex-col items-center justify-center bg-gradient-to-t from-neutral-950 to-transparent pointer-events-auto">
        <motion.button
          type="button"
          onClick={closeApp}
          onPanEnd={(e, info) => {
            // Drag or swipe down gesture triggers collapse back to grid
            if (info.offset.y > 10 || info.velocity.y > 10 || info.offset.y < -30) {
              closeApp();
            }
          }}
          whileTap={{ scale: 0.88, opacity: 0.6 }}
          className="group flex flex-col items-center py-3 px-12 cursor-pointer outline-none touch-none"
          aria-label="Click or swipe Home Indicator to collapse app back to grid"
        >
          <div className="h-1.5 w-36 rounded-full bg-white/70 group-hover:bg-white group-active:bg-white/90 shadow-md transition-colors" />
        </motion.button>
      </div>
    </motion.div>
  );
}


