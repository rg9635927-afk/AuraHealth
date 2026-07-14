"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAppState } from "@/hooks/useAppState";
import { AlertOctagon, ShieldAlert, XCircle, BellRing } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EmergencyButton() {
  const { sosActive, triggerSos, cancelSos } = useAppState();
  const [isPressing, setIsPressing] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);

  const HOLD_DURATION = 1500; // 1.5 seconds hold

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (sosActive) return; // Can cancel with a simple click below

    setIsPressing(true);
    setProgress(0);
    startTimeRef.current = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / HOLD_DURATION) * 100, 100);
      setProgress(pct);

      if (elapsed >= HOLD_DURATION) {
        triggerSos();
        handleMouseUp();
      }
    }, 30);
  };

  const handleMouseUp = () => {
    setIsPressing(false);
    setProgress(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // SVG parameters for the circular progress outline
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-red-50/50 dark:bg-red-950/10 rounded-3xl border border-red-100 dark:border-red-950/30">
      <AnimatePresence mode="wait">
        {!sosActive ? (
          <motion.div
            key="inactive"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="text-center space-y-4 flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer pulsing ring */}
              <div className="absolute w-32 h-32 rounded-full bg-red-500/20 dark:bg-red-500/10 animate-ping"></div>
              <div className="absolute w-28 h-28 rounded-full bg-red-500/30 dark:bg-red-500/15 animate-pulse-slow"></div>

              {/* Progress SVG Overlay */}
              <svg className="absolute w-36 h-36 transform -rotate-90 pointer-events-none select-none z-10">
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke="rgba(239, 68, 68, 0.2)"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke="#ef4444"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-75"
                />
              </svg>

              {/* Central Trigger SOS Button */}
              <button
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
                className={`relative w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-rose-600 text-white flex flex-col items-center justify-center shadow-xl shadow-red-500/30 active:scale-95 transition-all z-20 focus:outline-none select-none ${
                  isPressing ? "brightness-95 scale-[0.98]" : ""
                }`}
              >
                <AlertOctagon className="h-8 w-8 animate-bounce" />
                <span className="text-xs font-black tracking-widest mt-1">SOS</span>
              </button>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-bold text-gray-900 dark:text-white">Emergency Dispatch</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {isPressing ? "Keep holding..." : "Press & hold for 1.5 seconds to broadcast alert"}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="active"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="text-center space-y-4 flex flex-col items-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Massive active ringing animations */}
              <div className="absolute w-36 h-36 rounded-full bg-red-600/30 dark:bg-red-600/20 animate-ping"></div>
              <div className="absolute w-28 h-28 rounded-full bg-red-500/40 dark:bg-red-500/25 animate-pulse-slow"></div>

              <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-red-600 to-red-700 text-white flex flex-col items-center justify-center shadow-2xl shadow-red-600/40 z-20">
                <BellRing className="h-8 w-8 animate-spin" style={{ animationDuration: "3s" }} />
                <span className="text-[10px] font-black mt-1 uppercase tracking-wider">Active</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/50 px-4 py-2 rounded-2xl max-w-xs">
                <p className="text-xs font-bold text-red-700 dark:text-red-300">
                  SOS Alerts Broadcasted!
                </p>
                <p className="text-[10px] text-red-600/80 dark:text-red-400/80 mt-0.5 leading-relaxed">
                  GPS location and profile dispatched to Sarah Carter, Brother, and Cardiac Ward.
                </p>
              </div>

              <button
                onClick={cancelSos}
                className="flex items-center space-x-1.5 px-5 py-2 bg-slate-900 dark:bg-slate-900 text-white dark:text-slate-950 text-xs font-bold rounded-xl hover:opacity-90 transition-all active:scale-95 mx-auto shadow-md"
              >
                <XCircle className="h-4 w-4" />
                <span>Cancel Alert</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
