"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio-content";
import AppIcon from "@/components/AppIcon";
import Dock from "@/components/Dock";
import AppContainer from "@/components/apps/AppContainer";
import { Wifi } from "lucide-react";

/**
 * iOS Home Screen
 * Phase 4 – State Management & Shared Layout Morphing
 *
 * Coordinates activeApp state, AnimatePresence transitions,
 * and seamless full-screen app expansion.
 */
export default function Home() {
  const [activeApp, setActiveApp] = useState(null);
  const [currentTime, setCurrentTime] = useState("9:41");

  // Update time live based on visitor's local region/timezone
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now
        .toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        })
        .replace(/\s*(AM|PM|am|pm)/i, "");

      setCurrentTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter apps for the main home screen grid
  const gridApps = portfolioData.apps.filter((app) => app.dock === false);

  const handleAppClick = (app) => {
    if (app.type === "internal") {
      setActiveApp(app);
    }
  };

  const handleCloseApp = () => {
    setActiveApp(null);
  };

  return (
    <main className="relative flex h-full w-full flex-col justify-between overflow-hidden text-white select-none">
      {/* ── Background Home Screen Grid & UI Layer (Blurs when app is active) ── */}
      <motion.div
        animate={{
          scale: activeApp ? 0.93 : 1,
          filter: activeApp ? "blur(14px) brightness(0.6)" : "blur(0px) brightness(1)",
          opacity: activeApp ? 0.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
        className="flex h-full w-full flex-col justify-between overflow-hidden"
      >
        {/* ── System Status Bar (Top) ────────────────────────────────────────── */}
        <header
          aria-label="Status Bar"
          className="relative z-30 flex items-center justify-between px-6 pt-3 text-xs font-semibold tracking-wide text-white/90 drop-shadow-sm"
        >
          {/* Live Regional Clock */}
          <span className="font-semibold text-[13px] tracking-tight tabular-nums">
            {currentTime}
          </span>

          {/* Dynamic Island Spacer Region (Center) */}
          <div className="h-5 w-24" aria-hidden="true" />

          {/* Network & Battery Status Icons */}
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="text-[10px] font-bold tracking-tight">5G</span>
            <Wifi className="h-3.5 w-3.5" strokeWidth={2.5} />
            <div className="flex items-center gap-0.5">
              <div className="h-3 w-5.5 rounded-[4px] border border-white/80 p-[1.5px]">
                <div className="h-full w-full rounded-[2px] bg-white" />
              </div>
              <div className="h-1.5 w-[1.5px] rounded-r-[1px] bg-white/80" />
            </div>
          </div>
        </header>

        {/* ── Main App Grid (Center) ─────────────────────────────────────────── */}
        <section
          aria-label="App Grid"
          className="flex-1 px-4 pt-5 sm:pt-7"
        >
          <div className="grid grid-cols-4 gap-x-4 gap-y-6 justify-items-center">
            {gridApps.map((app) => (
              <AppIcon
                key={app.id}
                app={app}
                isDock={false}
                showLabel={true}
                onClick={handleAppClick}
              />
            ))}
          </div>
        </section>

        {/* ── Bottom Section: Frosted Glass Dock & Home Indicator ────────────── */}
        <footer className="relative z-30 flex flex-col items-center pb-1">
          <Dock onAppClick={handleAppClick} />

          {/* iOS Home Indicator Pill */}
          <div
            aria-hidden="true"
            className="mx-auto mt-1 mb-0.5 h-1 w-32 rounded-full bg-white/60 shadow-sm"
          />
        </footer>
      </motion.div>

      {/* ── Active App Overlay (Framer Motion Shared Layout Morphing) ──────── */}
      <AnimatePresence>
        {activeApp && (
          <AppContainer app={activeApp} closeApp={handleCloseApp} />
        )}
      </AnimatePresence>
    </main>
  );
}





